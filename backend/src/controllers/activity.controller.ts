import type { Response, NextFunction } from "express";

import type { AuthRequest } from "../middleware/auth.middleware.js";
import { ActivityService } from "../services/activity.service.js";
import type { CreateActivityInput, UpdateActivityInput } from "../validators/activity.validator.js";

/**
 * Get all activities for the current user
 */
export const getActivities = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error("User not authenticated");
    }

    const activities = await ActivityService.getUserActivities(req.user.userId);

    res.status(200).json({
      activities,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single activity by ID
 */
export const getActivity = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error("User not authenticated");
    }

    const { id } = req.params;
    const activity = await ActivityService.getActivityById(id, req.user.userId);

    res.status(200).json({
      activity,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new activity
 */
export const createActivity = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error("User not authenticated");
    }

    const data: CreateActivityInput = req.body;
    const activity = await ActivityService.createActivity(req.user.userId, data);

    res.status(201).json({
      message: "Activity created successfully",
      activity,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update an activity
 */
export const updateActivity = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error("User not authenticated");
    }

    const { id } = req.params;
    const data: UpdateActivityInput = req.body;
    const activity = await ActivityService.updateActivity(id, req.user.userId, data);

    res.status(200).json({
      message: "Activity updated successfully",
      activity,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete an activity
 */
export const deleteActivity = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error("User not authenticated");
    }

    const { id } = req.params;
    const result = await ActivityService.deleteActivity(id, req.user.userId);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete all activities
 */
export const deleteAllActivities = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error("User not authenticated");
    }

    const result = await ActivityService.deleteAllUserActivities(req.user.userId);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

/**
 * Seed default activities
 */
export const seedActivities = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error("User not authenticated");
    }

    const result = await ActivityService.seedDefaultActivities(req.user.userId);

    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};
