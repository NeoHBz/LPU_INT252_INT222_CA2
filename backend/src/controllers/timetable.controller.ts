import type { Response, NextFunction } from "express";
import type { AuthRequest } from "../middleware/auth.middleware.js";
import { TimetableService } from "../services/timetable.service.js";

/**
 * Generate a new timetable
 */
export const generateTimetable = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error("User not authenticated");
    }
    
    // Optional: Allow passing a start date in body
    const { startDate } = req.body;
    const start = startDate ? new Date(startDate) : undefined;

    const timetable = await TimetableService.generateTimetable(req.user.userId, start);

    res.status(201).json({
      message: "Timetable generated successfully",
      timetable,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get the current active timetable
 */
export const getCurrentTimetable = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error("User not authenticated");
    }

    const timetable = await TimetableService.getActiveTimetable(req.user.userId);

    if (!timetable) {
        res.status(404).json({ message: "No active timetable found. Please generate one." });
        return; 
    }

    res.status(200).json({
      timetable,
    });
  } catch (error) {
    next(error);
  }
};
