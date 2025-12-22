// Activity types matching backend
export type ActivityType =
    | "Classes"
    | "Studying"
    | "Coding"
    | "Gaming"
    | "Exercise"
    | "Shower"
    | "GettingReady"
    | "Movies"
    | "Custom"
    | "LifeStyle";

export type EnergyLevel = "High" | "Medium" | "Low";

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export type PriorityLevel = "High" | "Medium" | "Low";

export interface FixedSchedule {
  id?: string;
  dayOfWeek: DayOfWeek;
  startTime: string; // "HH:mm"
  endTime: string; // "HH:mm"
}

export interface FlexibleConfig {
  id?: string;
  priority: PriorityLevel;
  minimumDuration: number; // in minutes
}

export interface Activity {
    id: string;
    userId: string;
    name: string;
    activityType: ActivityType;
    energyRequired: EnergyLevel;
    isFixed: boolean;
    repeatDays: DayOfWeek[];
    createdAt: string;
    updatedAt: string;
    color?: string;
    icon?: string;
    description?: string;
    fixedSchedules?: FixedSchedule[];
    flexibleConfig?: FlexibleConfig | null;
}

export interface CreateActivityRequest {
    name: string;
    activityType: ActivityType;
    energyRequired: EnergyLevel;
    isFixed: boolean;
    repeatDays: DayOfWeek[];
    color?: string;
    icon?: string;
    description?: string;
    fixedSchedules?: FixedSchedule[];
    flexibleConfig?: FlexibleConfig;
}

export interface UpdateActivityRequest {
    name?: string;
    activityType?: ActivityType;
    energyRequired?: EnergyLevel;
    isFixed?: boolean;
    repeatDays?: DayOfWeek[];
    color?: string;
    icon?: string;
    description?: string;
    fixedSchedules?: FixedSchedule[];
    flexibleConfig?: FlexibleConfig;
}
