import type { Request, Response, NextFunction } from "express";

import { AuthService } from "../services/auth.service.js";
import { UnauthorizedError } from "../utils/errors.js";

// Extend Express Request type to include user
export interface AuthRequest extends Request {
  user?: {
    userId: string;
  };
}

/**
 * Middleware to authenticate JWT token
 */
export const authenticate = async (
  req: AuthRequest,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new UnauthorizedError("No token provided");
    }

    const token = authHeader.substring(7); // Remove "Bearer " prefix

    // Verify token
    const decoded = AuthService.verifyToken(token);

    // Attach user to request
    req.user = decoded;

    next();
  } catch (error) {
    next(error);
  }
};
