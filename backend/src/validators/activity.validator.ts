import { z } from "zod";

// Enums (matching Prisma schema)
export const ActivityTypeEnum = z.enum([
  "Classes",
  "Studying",
  "Coding",
  "Gaming",
  "Exercise",
  "Shower",
  "GettingReady",
  "Movies",
  "Custom",
  "LifeStyle",
]);

export const EnergyLevelEnum = z.enum(["High", "Medium", "Low"]);

export const DayOfWeekEnum = z.enum([
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
]);

export const PriorityLevelEnum = z.enum(["High", "Medium", "Low"]);

// Fixed activity schedule schema
export const fixedScheduleSchema = z.object({
  dayOfWeek: DayOfWeekEnum,
  startTime: z
    .string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format (HH:mm)"),
  endTime: z
    .string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format (HH:mm)"),
});

// Flexible activity config schema
export const flexibleConfigSchema = z.object({
  priority: PriorityLevelEnum,
  minimumDuration: z
    .number()
    .int()
    .min(15, "Minimum duration must be at least 15 minutes"),
});

// Create activity schema
export const createActivitySchema = z
  .object({
    name: z.string().min(1, "Activity name is required").max(100),
    activityType: ActivityTypeEnum,
    energyRequired: EnergyLevelEnum,
    isFixed: z.boolean(),
    repeatDays: z.array(DayOfWeekEnum).min(1, "At least one day must be selected"),
    color: z.string().optional(),
    icon: z.string().optional(),
    description: z.string().optional(),
    fixedSchedules: z.array(fixedScheduleSchema).optional(),
    flexibleConfig: flexibleConfigSchema.optional(),
  })
  .refine(
    (data) => {
      // If fixed, must have fixedSchedules
      if (data.isFixed && (!data.fixedSchedules || data.fixedSchedules.length === 0)) {
        return false;
      }
      // If flexible, must have flexibleConfig
      if (!data.isFixed && !data.flexibleConfig) {
        return false;
      }
      return true;
    },
    {
      message: "Fixed activities require schedules, flexible activities require config",
    },
  );

export type CreateActivityInput = z.infer<typeof createActivitySchema>;

// Update activity schema (all fields optional except those that make sense)
export const updateActivitySchema = z.object({
  name: z.string().min(1).max(100).optional(),
  activityType: ActivityTypeEnum.optional(),
  energyRequired: EnergyLevelEnum.optional(),
  isFixed: z.boolean().optional(),
  repeatDays: z.array(DayOfWeekEnum).min(1).optional(),
  color: z.string().optional(),
  icon: z.string().optional(),
  description: z.string().optional(),
  fixedSchedules: z.array(fixedScheduleSchema).optional(),
  flexibleConfig: flexibleConfigSchema.optional(),
});

export type UpdateActivityInput = z.infer<typeof updateActivitySchema>;
