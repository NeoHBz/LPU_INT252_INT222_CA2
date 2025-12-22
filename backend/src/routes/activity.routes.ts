import { Router } from "express";

import * as activityController from "../controllers/activity.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { validateRequest } from "../middleware/validate.middleware.js";
import {
  createActivitySchema,
  updateActivitySchema,
} from "../validators/activity.validator.js";

const router = Router();

// All activity routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/activities
 * @desc    Get all activities for current user
 * @access  Private
 */
router.get("/", activityController.getActivities);

/**
 * @route   GET /api/activities/:id
 * @desc    Get a single activity by ID
 * @access  Private
 */
router.get("/:id", activityController.getActivity);

/**
 * @route   POST /api/activities
 * @desc    Create a new activity
 * @access  Private
 */
router.post(
  "/",
  validateRequest(createActivitySchema),
  activityController.createActivity,
);

/**
 * @route   PUT /api/activities/:id
 * @desc    Update an activity
 * @access  Private
 */
router.put(
  "/:id",
  validateRequest(updateActivitySchema),
  activityController.updateActivity,
);

/**
 * @route   DELETE /api/activities/:id
 * @desc    Delete an activity
 * @access  Private
 */
router.delete("/:id", activityController.deleteActivity);

/**
 * @route   DELETE /api/activities/all/bulk
 * @desc    Delete all activities
 * @access  Private
 */
router.delete("/all/bulk", activityController.deleteAllActivities);

/**
 * @route   POST /api/activities/seed
 * @desc    Seed default activities
 * @access  Private
 */
router.post("/seed", activityController.seedActivities);

export default router;
