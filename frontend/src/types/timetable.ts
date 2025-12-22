import type { Activity } from "./activity";

export interface TimetableSlot {
    id: string;
    timetableId: string;
    activityId?: string | null;
    dayOfWeek: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
    startTime: string; // "HH:mm"
    endTime: string; // "HH:mm"
    isLocked: boolean;
    slotType: "Fixed" | "Generated" | "Sleep";
    activity?: Activity | null;
}

export interface GeneratedTimetable {
    id: string;
    userId: string;
    weekStartDate: string; // ISO Date string
    generatedAt: string;
    isActive: boolean;
    slots: TimetableSlot[];
}

export interface GenerateTimetableResponse {
    message: string;
    timetable: GeneratedTimetable;
}

export interface GetTimetableResponse {
    timetable: GeneratedTimetable;
}
