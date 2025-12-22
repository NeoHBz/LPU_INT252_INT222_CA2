import { Router } from "express";
import * as timetableController from "../controllers/timetable.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = Router();

router.use(authenticate);

/**
 * @route   POST /api/timetable/generate
 * @desc    Trigger timetable generation
 * @access  Private
 */
router.post("/generate", timetableController.generateTimetable);

/**
 * @route   GET /api/timetable/current
 * @desc    Get current active timetable
 * @access  Private
 */
router.get("/current", timetableController.getCurrentTimetable);

export default router;
