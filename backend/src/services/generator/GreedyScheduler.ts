import {
  addDays,
  addMinutes,
  format,
  isAfter,
  isBefore,
  isEqual,
  setHours,
  setMinutes,
  startOfDay,
} from "date-fns";
import type {
  Activity,
  FixedActivitySchedule,
  FlexibleActivityConfig,
} from "@prisma/client";

// Types for our internal scheduling grid
export interface TimeSlot {
  time: Date;
  isOccupied: boolean;
  activityId?: string;
  activityName?: string;
  activityType?: string;
}

export interface DaySchedule {
  date: Date;
  dayOfWeek: string;
  slots: TimeSlot[];
}

export class GreedyScheduler {
  private startDate: Date;
  private endDate: Date;
  private activities: (Activity & {
    fixedSchedules: FixedActivitySchedule[];
    flexibleConfig: FlexibleActivityConfig | null;
  })[];
  private schedule: DaySchedule[] = [];

  // Configuration
  private readonly SLOT_DURATION = 15; // minutes
  private readonly DAY_START_HOUR = 6; // 6 AM
  private readonly DAY_START_MINUTE = 30; // 6:30 AM
  private readonly DAY_END_HOUR = 23; // 11 PM

  constructor(
    startDate: Date,
    daysToGenerate: number,
    activities: (Activity & {
      fixedSchedules: FixedActivitySchedule[];
      flexibleConfig: FlexibleActivityConfig | null;
    })[],
  ) {
    this.startDate = startOfDay(startDate);
    this.endDate = addDays(this.startDate, daysToGenerate);
    this.activities = activities;
    this.initializeGrid();
  }

  /**
   * Initialize the empty grid for the requested days
   */
  private initializeGrid() {
    let currentDate = this.startDate;

    while (isBefore(currentDate, this.endDate)) {
      const dayOfWeek = format(currentDate, "EEEE");
      const slots: TimeSlot[] = [];

      let currentTime = setMinutes(
        setHours(currentDate, this.DAY_START_HOUR),
        this.DAY_START_MINUTE,
      );
      const endTime = setMinutes(setHours(currentDate, this.DAY_END_HOUR), 59);

      while (isBefore(currentTime, endTime)) {
        slots.push({
          time: new Date(currentTime),
          isOccupied: false,
        });
        currentTime = addMinutes(currentTime, this.SLOT_DURATION);
      }

      this.schedule.push({
        date: new Date(currentDate),
        dayOfWeek,
        slots,
      });

      currentDate = addDays(currentDate, 1);
    }
  }

  /**
   * Run the generation algorithm
   */
  public generate(): DaySchedule[] {
    this.placeFixedActivities();
    this.placeFixedActivities();
    this.placeRandomBreaks();
    this.placeFlexibleActivities();
    return this.schedule;
  }

  /**
   * Phase 1: Place all fixed activities (classes, etc.)
   * These define the "skeleton" of the timetable.
   */
  private placeFixedActivities() {
    const fixedActivities = this.activities.filter((a) => a.isFixed);

    for (const activity of fixedActivities) {
      if (!activity.fixedSchedules) continue;

      for (const schedule of activity.fixedSchedules) {
        // Find days in our grid that match this schedule's day of week
        const matchingDays = this.schedule.filter(
          (d) => d.dayOfWeek === schedule.dayOfWeek,
        );

        for (const day of matchingDays) {
          // Apply this schedule to this day
          this.occupySlotsForFixedActivity(day, activity, schedule);
        }
      }
    }
  }

  /**
   * Helper to mark slots as occupied for a fixed activity
   */
  private occupySlotsForFixedActivity(
    day: DaySchedule,
    activity: Activity,
    schedule: FixedActivitySchedule,
  ) {
    const startTimeParts = schedule.startTime.split(":").map(Number);
    const endTimeParts = schedule.endTime.split(":").map(Number);

    // Create Date objects for comparison for this specific day
    const startDateTime = setMinutes(
      setHours(day.date, startTimeParts[0]),
      startTimeParts[1],
    );
    const endDateTime = setMinutes(setHours(day.date, endTimeParts[0]), endTimeParts[1]);

    for (const slot of day.slots) {
      // A slot is occupied if it falls within the start (inclusive) and end (exclusive) range
      // We use >= start and < end so that a 9:00-10:00 activity doesn't conflict with a 10:00-11:00 one
      if (
        (isEqual(slot.time, startDateTime) || isBefore(startDateTime, slot.time)) &&
        isBefore(slot.time, endDateTime)
      ) {
        slot.isOccupied = true;
        slot.activityId = activity.id;
        slot.activityName = activity.name;
        slot.activityType = activity.activityType;
      }
    }
  }

  /**
   * Phase 1.5: Randomly insert breaks
   * Randomly marks 1-2 hour blocks as occupied to prevent burnout and create spacing.
   */
  private placeRandomBreaks() {
    for (const day of this.schedule) {
      // Don't place breaks on weekends if not needed, but let's assume breaks are good every day.
      // We only want breaks between 9 AM and 5 PM (typical "work" hours)
      const startLimitHour = 9;
      const endLimitHour = 17;

      // Chance to place a break on this day (e.g., 80%)
      if (Math.random() > 0.8) continue;

      let breaksPlaced = 0;
      const maxBreaks = Math.floor(Math.random() * 2) + 1; // 1 or 2 breaks

      // Try 10 times to find a spot for a break
      for (let attempt = 0; attempt < 10 && breaksPlaced < maxBreaks; attempt++) {
        const durationHours = Math.floor(Math.random() * 2) + 1; // 1 or 2 hours
        const durationSlots = (durationHours * 60) / this.SLOT_DURATION;

        // Pick a random start slot index that aligns with an hour
        const validSlots = day.slots.filter((s) => {
          const h = s.time.getHours();
          return (
            h >= startLimitHour &&
            h < endLimitHour &&
            s.time.getMinutes() === 0 &&
            !s.isOccupied
          );
        });

        if (validSlots.length === 0) break;

        const randomSlot = validSlots[Math.floor(Math.random() * validSlots.length)];
        const startIndex = day.slots.indexOf(randomSlot);

        // Check if we can fit the break
        if (this.canFit(day, startIndex, durationSlots)) {
          this.fillGapWithBreak(day, startIndex, durationSlots);
          breaksPlaced++;
        }
      }
    }
  }

  private canFit(day: DaySchedule, startIndex: number, count: number): boolean {
    if (startIndex + count > day.slots.length) return false;
    for (let i = 0; i < count; i++) {
      if (day.slots[startIndex + i].isOccupied) return false;
    }
    return true;
  }

  private fillGapWithBreak(day: DaySchedule, startIndex: number, count: number) {
    for (let i = 0; i < count; i++) {
      const slot = day.slots[startIndex + i];
      slot.isOccupied = true;
      slot.activityName = "Break";
      slot.activityType = "Break";
      // No activityId, so it won't link to a DB activity, creating a 'gap' in UI or a 'Break' block depending on how UI handles it.
      // If the UI ignores slots without activityId, it will show as whitespace, which is perfect.
    }
  }

  /**
   * Phase 2: Place flexible activities (studying, gym, etc.)
   * We prioritize by priority level (High > Medium > Low).
   */
  private placeFlexibleActivities() {
    const flexibleActivities = this.activities.filter(
      (a) => !a.isFixed && a.flexibleConfig,
    );

    // Sort by priority: High (3) > Medium (2) > Low (1)
    flexibleActivities.sort((a, b) => {
      const priorityMap: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
      const pA = priorityMap[a.flexibleConfig!.priority] || 0;
      const pB = priorityMap[b.flexibleConfig!.priority] || 0;
      return pB - pA;
    });

    for (const activity of flexibleActivities) {
      // For each day this activity wants to repeat
      for (const dayOfWeek of activity.repeatDays) {
        // Find matching days in our schedule grid
        const matchingDays = this.schedule.filter((d) => d.dayOfWeek === dayOfWeek);

        for (const day of matchingDays) {
          this.tryPlaceFlexibleActivityOnDay(day, activity);
        }
      }
    }
  }

  /**
   * Try to find a contiguous block of free slots large enough for the activity
   */
  private tryPlaceFlexibleActivityOnDay(
    day: DaySchedule,
    activity: Activity & { flexibleConfig: FlexibleActivityConfig | null },
  ) {
    const durationMinutes = activity.flexibleConfig!.minimumDuration;
    const slotsNeeded = Math.ceil(durationMinutes / this.SLOT_DURATION);

    // Simple greedy strategy: Find the first available gap that fits
    // A smarter version would try to optimize distribution or energy levels

    // Constraint: Studying cannot be 2 hours before first class or 2 hours after last class
    let restrictedStart: Date | null = null;
    let restrictedEnd: Date | null = null;

    if (activity.activityType === "Studying" || activity.activityType === "Coding") {
      // Find all class slots for this day
      const classSlots = day.slots.filter(
        (s) => s.isOccupied && s.activityType === "Classes",
      );

      if (classSlots.length > 0) {
        // Find min start and max end
        // user might have explicitly sorted slots, but let's be safe
        const sortedClassSlots = [...classSlots].sort(
          (a, b) => a.time.getTime() - b.time.getTime(),
        );

        const firstClassStart = sortedClassSlots[0].time;
        // The last slot represents a 15 min chunk starting at time T.
        // So the class effectively ends at LastSlot.time + 15 mins.
        const lastClassSlot = sortedClassSlots[sortedClassSlots.length - 1];
        const lastClassEnd = addMinutes(lastClassSlot.time, this.SLOT_DURATION);

        // Buffer: 2 hours = 120 minutes
        restrictedStart = addMinutes(firstClassStart, -120);
        restrictedEnd = addMinutes(lastClassEnd, 120);
      }
    }

    let currentRunStart = -1;
    let currentRunLength = 0;

    for (let i = 0; i < day.slots.length; i++) {
      const slot = day.slots[i];
      let isRestricted = false;

      // Check specific constraint for Studying/Coding
      if (restrictedStart && restrictedEnd) {
        // If slot time is >= restrictedStart AND slot time < restrictedEnd
        // It falls in the buffer zone OR the class block itself
        // (Classes are already occupied so they are caught by !isOccupied check,
        // but the buffer zones are free slots we must treat as occupied)
        if (
          (isEqual(slot.time, restrictedStart) || isAfter(slot.time, restrictedStart)) &&
          isBefore(slot.time, restrictedEnd)
        ) {
          isRestricted = true;
        }
      }

      if (!slot.isOccupied && !isRestricted) {
        if (currentRunStart === -1) currentRunStart = i;
        currentRunLength++;

        if (currentRunLength >= slotsNeeded) {
          // We found a gap! Fill it.
          this.fillGap(day, currentRunStart, slotsNeeded, activity);
          return; // Placed successfully for this day
        }
      } else {
        // Reset run
        currentRunStart = -1;
        currentRunLength = 0;
      }
    }
  }

  private fillGap(
    day: DaySchedule,
    startIndex: number,
    count: number,
    activity: Activity,
  ) {
    for (let i = 0; i < count; i++) {
      const slot = day.slots[startIndex + i];
      slot.isOccupied = true;
      slot.activityId = activity.id;
      slot.activityName = activity.name;
      slot.activityType = activity.activityType;
    }
  }
}
