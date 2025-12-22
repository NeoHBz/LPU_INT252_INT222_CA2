import type { Response, NextFunction } from "express";

import type { AuthRequest } from "../middleware/auth.middleware.js";
import { AuthService } from "../services/auth.service.js";
import { UnauthorizedError } from "../utils/errors.js";
import type {
  ChangePasswordInput,
  LoginInput,
  RegisterInput,
  UpdateProfileInput,
} from "../validators/auth.validator.js";

/**
 * Register a new user
 */
export const register = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data: RegisterInput = req.body;
    const result = await AuthService.register(data);

    res.status(201).json({
      message: "User registered successfully",
      user: result.user,
      token: result.token,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Login user
 */
export const login = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data: LoginInput = req.body;
    const result = await AuthService.login(data);

    res.status(200).json({
      message: "Login successful",
      user: result.user,
      token: result.token,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get current user profile
 */
export const getCurrentUser = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new UnauthorizedError("User not authenticated");
    }

    const user = await AuthService.getUserById(req.user.userId);

    res.status(200).json({
      user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update current user's profile (display name)
 */
export const updateProfile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new UnauthorizedError("User not authenticated");
    }

    const data: UpdateProfileInput = req.body;
    const user = await AuthService.updateProfile(req.user.userId, data);

    res.status(200).json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Change current user's password
 */
export const changePassword = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new UnauthorizedError("User not authenticated");
    }

    const data: ChangePasswordInput = req.body;
    const user = await AuthService.changePassword(req.user.userId, data);

    res.status(200).json({
      message: "Password updated successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Logout user (client-side token removal)
 */
export const logout = async (
  _req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    // With JWT, logout is handled client-side by removing the token
    // This endpoint is mainly for consistency
    res.status(200).json({
      message: "Logout successful",
    });
  } catch (error) {
    next(error);
  }
};
