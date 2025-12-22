import type { Request, Response, NextFunction } from "express";
import { type ZodSchema } from "zod";

/**
 * Middleware to validate request body with Zod schema
 */
export const validateRequest = (schema: ZodSchema) => {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      req.body = await schema.parseAsync(req.body);
      next();
    } catch (error) {
      next(error); // Will be handled by error handler middleware
    }
  };
};
