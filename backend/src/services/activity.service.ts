import prisma from "../config/database.js";
import { NotFoundError, ValidationError } from "../utils/errors.js";
import type { CreateActivityInput, UpdateActivityInput } from "../validators/activity.validator.js";

export class ActivityService {
  /**
   * Get all activities for a user
   */
  static async getUserActivities(userId: string) {
    const activities = await prisma.activity.findMany({
      where: { userId },
      include: {
        fixedSchedules: true,
        flexibleConfig: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return activities;
  }

  /**
   * Get a single activity by ID
   */
  static async getActivityById(activityId: string, userId: string) {
    const activity = await prisma.activity.findFirst({
      where: { id: activityId, userId },
      include: {
        fixedSchedules: true,
        flexibleConfig: true,
      },
    });

    if (!activity) {
      throw new NotFoundError("Activity not found");
    }

    return activity;
  }

  /**
   * Create a new activity
   */
  static async createActivity(userId: string, data: CreateActivityInput) {
    // Validate time ranges for fixed schedules
    if (data.isFixed && data.fixedSchedules) {
      this.validateTimeRanges(data.fixedSchedules);
    }

    // Create activity with related data
    const activity = await prisma.activity.create({
      data: {
        userId,
        name: data.name,
        activityType: data.activityType,
        energyRequired: data.energyRequired,
        isFixed: data.isFixed,
        repeatDays: data.repeatDays,
        color: data.color,
        icon: data.icon,
        fixedSchedules:
          data.isFixed && data.fixedSchedules
            ? {
                create: data.fixedSchedules,
              }
            : undefined,
        flexibleConfig:
          !data.isFixed && data.flexibleConfig
            ? {
                create: data.flexibleConfig,
              }
            : undefined,
      },
      include: {
        fixedSchedules: true,
        flexibleConfig: true,
      },
    });

    return activity;
  }

  /**
   * Update an activity
   */
  static async updateActivity(
    activityId: string,
    userId: string,
    data: UpdateActivityInput,
  ) {
    // Check if activity exists and belongs to user
    await this.getActivityById(activityId, userId);

    // Validate time ranges if provided
    if (data.fixedSchedules) {
      this.validateTimeRanges(data.fixedSchedules);
    }

    // Update activity
    const activity = await prisma.activity.update({
      where: { id: activityId },
      data: {
        name: data.name,
        activityType: data.activityType,
        energyRequired: data.energyRequired,
        isFixed: data.isFixed,
        repeatDays: data.repeatDays,
        color: data.color,
        icon: data.icon,
        // If switching types, handle the related data
        fixedSchedules: data.fixedSchedules
          ? {
              deleteMany: {},
              create: data.fixedSchedules,
            }
          : undefined,
        flexibleConfig: data.flexibleConfig
          ? {
              upsert: {
                create: data.flexibleConfig,
                update: data.flexibleConfig,
              },
            }
          : undefined,
      },
      include: {
        fixedSchedules: true,
        flexibleConfig: true,
      },
    });

    return activity;
  }

  /**
   * Delete an activity
   */
  static async deleteActivity(activityId: string, userId: string) {
    // Check if activity exists and belongs to user
    await this.getActivityById(activityId, userId);

    await prisma.activity.delete({
      where: { id: activityId },
    });

    return { message: "Activity deleted successfully" };
  }

  /**
   * Delete all activities for a user
   */
  static async deleteAllUserActivities(userId: string) {
    // Delete all future schedule slots associated with this user's activities
    // First find all activity IDs
    const userActivities = await prisma.activity.findMany({
      where: { userId },
      select: { id: true },
    });

    const activityIds = userActivities.map((a) => a.id);

    if (activityIds.length > 0) {
      // Delete timetable slots
      await prisma.timetableSlot.deleteMany({
        where: {
          activityId: { in: activityIds },
        },
      });

      // Delete activities
      await prisma.activity.deleteMany({
        where: { userId },
      });
    }

    return { message: "All activities deleted successfully" };
  }

  /**
   * Validate time ranges don't overlap for same day
   */
  private static validateTimeRanges(
    schedules: Array<{ dayOfWeek: string; startTime: string; endTime: string }>,
  ) {
    for (const schedule of schedules) {
      if (schedule.startTime >= schedule.endTime) {
        throw new ValidationError(
          `Invalid time range for ${schedule.dayOfWeek}: start time must be before end time`,
        );
      }
    }

    // Check for overlaps on the same day
    const dayGroups = schedules.reduce(
      (acc, schedule) => {
        if (!acc[schedule.dayOfWeek]) {
          acc[schedule.dayOfWeek] = [];
        }
        acc[schedule.dayOfWeek].push(schedule);
        return acc;
      },
      {} as Record<string, typeof schedules>,
    );

    for (const [day, daySchedules] of Object.entries(dayGroups)) {
      for (let i = 0; i < daySchedules.length; i++) {
        for (let j = i + 1; j < daySchedules.length; j++) {
          const a = daySchedules[i];
          const b = daySchedules[j];

          if (
            (a.startTime < b.endTime && a.endTime > b.startTime) ||
            (b.startTime < a.endTime && b.endTime > a.startTime)
          ) {
            throw new ValidationError(
              `Overlapping time ranges on ${day}: ${a.startTime}-${a.endTime} and ${b.startTime}-${b.endTime}`,
            );
          }
        }
      }
    }
    }
  
  /**
   * Seed default activities for a user
   */
  static async seedDefaultActivities(userId: string) {
    // 1. Clear existing activities
    await this.deleteAllUserActivities(userId);

    const { SEED_DATA } = await import("../utils/seedData.js");

    // 2. Create new activities
    // We use a loop to handle the relations properly
    const createdActivities = [];

    for (const activityData of SEED_DATA) {
      // Cast the string types to Enums if necessary, or let Prisma handle it if strings match
      // The SEED_DATA has strings that match the Enums
      
      const activity = await prisma.activity.create({
        data: {
          userId,
          name: activityData.name,
          description: activityData.description,
          activityType: activityData.activityType as any,
          energyRequired: activityData.energyRequired as any,
          isFixed: activityData.isFixed,
          repeatDays: activityData.repeatDays as any,
          color: activityData.color,
          icon: activityData.icon,
          fixedSchedules:
            activityData.isFixed && activityData.fixedSchedules
              ? {
                  create: activityData.fixedSchedules.map(schedule => ({
                      dayOfWeek: schedule.dayOfWeek as any,
                      startTime: schedule.startTime,
                      endTime: schedule.endTime
                  })),
                }
              : undefined,
          flexibleConfig:
            !activityData.isFixed && activityData.flexibleConfig
              ? {
                  create: {
                      priority: activityData.flexibleConfig.priority as any,
                      minimumDuration: activityData.flexibleConfig.minimumDuration
                  },
                }
              : undefined,
        },
      });
      console.log(`Created activity: ${JSON.stringify(activity)}`);
      createdActivities.push(activity);
    }
    return { message: `Successfully seeded ${createdActivities.length} activities` };
  }
}
