import { startOfDay, format, addMinutes } from "date-fns";
import prisma from "../config/database.js";
import { GreedyScheduler } from "./generator/GreedyScheduler.js";
import type { DaySchedule } from "./generator/GreedyScheduler.js";
import type { SlotType } from "@prisma/client"; // Import SlotType if needed

export class TimetableService {
  /**
   * Generate a timetable for the upcoming week for a user
   */
  static async generateTimetable(userId: string, startDate?: Date) {
    // 1. Determine generation range (default to next 7 days or start of next week)
    const start = startDate ? startOfDay(startDate) : startOfDay(new Date());
    const DAYS_TO_GENERATE = 7;

    // 2. Fetch all user activities
    const activities = await prisma.activity.findMany({
      where: { userId },
      include: {
        fixedSchedules: true,
        flexibleConfig: true,
      },
    });

    // 3. Run the Scheduler Engine
    const scheduler = new GreedyScheduler(start, DAYS_TO_GENERATE, activities);
    const generatedSchedule: DaySchedule[] = scheduler.generate();

    // 4. Save to Database
    // One "Active" timetable per week.

    // const end = addWeeks(start, 1); // Unused

    const generatedTimetable = await prisma.generatedTimetable.create({
      data: {
        userId,
        weekStartDate: start,
        isActive: true,
      },
    });

    // 5. Bulk create slots
    const slotsToCreate = [];

    for (const day of generatedSchedule) {
      for (const slot of day.slots) {
        if (slot.isOccupied && slot.activityId) {
          const startTimeStr = format(slot.time, "HH:mm");
          const endTimeStr = format(addMinutes(slot.time, 15), "HH:mm");

          slotsToCreate.push({
            timetableId: generatedTimetable.id,
            activityId: slot.activityId,
            dayOfWeek: day.dayOfWeek as any, // Cast to enum
            startTime: startTimeStr,
            endTime: endTimeStr,
            slotType: "Generated" as SlotType, // Cast to proper SlotType enum
          });
        }
      }
    }

    if (slotsToCreate.length > 0) {
      await prisma.timetableSlot.createMany({
        data: slotsToCreate,
      });
    }

    // 6. Return the full structured result
    return await this.getTimetableById(generatedTimetable.id);
  }

  /**
   * Get the current active timetable for a user
   */
  static async getActiveTimetable(userId: string) {
    // const today = new Date();

    // Find the timetable that encompasses today
    const timetable = await prisma.generatedTimetable.findFirst({
      where: {
        userId,
        isActive: true,
        // You might want to filter by date range too, but for V1 just getting latest active is fine
      },
      orderBy: {
        generatedAt: "desc",
      },
      include: {
        slots: {
          include: {
            activity: true,
          },
          orderBy: {
            startTime: "asc",
          },
        },
      },
    });

    return timetable;
  }

  static async getTimetableById(id: string) {
    return await prisma.generatedTimetable.findUnique({
      where: { id },
      include: {
        slots: {
          include: {
            activity: true,
          },
          orderBy: {
            startTime: "asc",
          },
        },
      },
    });
  }
}
