import { Router } from "express";

import * as authController from "../controllers/auth.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { validateRequest } from "../middleware/validate.middleware.js";
import {
	changePasswordSchema,
	loginSchema,
	registerSchema,
	updateProfileSchema,
} from "../validators/auth.validator.js";

const router = Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post("/register", validateRequest(registerSchema), authController.register);

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post("/login", validateRequest(loginSchema), authController.login);

/**
 * @route   GET /api/auth/me
 * @desc    Get current user profile
 * @access  Private
 */
router.get("/me", authenticate, authController.getCurrentUser);

/**
 * @route   PUT /api/auth/profile
 * @desc    Update current user's profile
 * @access  Private
 */
router.put(
	"/profile",
	authenticate,
	validateRequest(updateProfileSchema),
	authController.updateProfile,
);

/**
 * @route   PUT /api/auth/password
 * @desc    Change current user's password
 * @access  Private
 */
router.put(
	"/password",
	authenticate,
	validateRequest(changePasswordSchema),
	authController.changePassword,
);

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user
 * @access  Private
 */
router.post("/logout", authenticate, authController.logout);

export default router;
