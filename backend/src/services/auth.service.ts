import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { config } from "../config/index.js";
import prisma from "../config/database.js";
import { UnauthorizedError, ValidationError } from "../utils/errors.js";
import type {
  ChangePasswordInput,
  LoginInput,
  RegisterInput,
  UpdateProfileInput,
  UserResponse,
} from "../validators/auth.validator.js";

export class AuthService {
  /**
   * Register a new user
   */
  static async register(
    data: RegisterInput,
  ): Promise<{ user: UserResponse; token: string }> {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new ValidationError("User with this email already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
      },
    });

    // Generate JWT token
    const token = this.generateToken(user.id);

    // Return user without password
    const userResponse: UserResponse = {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    return { user: userResponse, token };
  }

  /**
   * Login user
   */
  static async login(data: LoginInput): Promise<{ user: UserResponse; token: string }> {
    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw new UnauthorizedError("Invalid credentials");
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedError("Invalid credentials");
    }

    // Generate JWT token
    const token = this.generateToken(user.id);

    // Return user without password
    const userResponse: UserResponse = {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    return { user: userResponse, token };
  }

  /**
   * Get user by ID
   */
  static async getUserById(userId: string): Promise<UserResponse> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new UnauthorizedError("User not found");
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  /**
   * Update user profile (currently only display name)
   */
  static async updateProfile(
    userId: string,
    data: UpdateProfileInput,
  ): Promise<UserResponse> {
    const user = await prisma.user.update({
      where: { id: userId },
      data: { name: data.name },
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  /**
   * Change user password
   */
  static async changePassword(
    userId: string,
    data: ChangePasswordInput,
  ): Promise<UserResponse> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new UnauthorizedError("User not found");
    }

    const isPasswordValid = await bcrypt.compare(data.currentPassword, user.password);

    if (!isPasswordValid) {
      throw new ValidationError("Current password is incorrect");
    }

    const newHashedPassword = await bcrypt.hash(data.newPassword, 10);

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { password: newHashedPassword },
    });

    return {
      id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      createdAt: updatedUser.createdAt,
      updatedAt: updatedUser.updatedAt,
    };
  }

  /**
   * Generate JWT token
   */
  private static generateToken(userId: string): string {
    return jwt.sign({ userId }, config.jwtSecret as any, {
      expiresIn: config.jwtExpiresIn as any,
    });
  }

  /**
   * Verify JWT token
   */
  static verifyToken(token: string): { userId: string } {
    try {
      const decoded = jwt.verify(token, config.jwtSecret) as { userId: string };
      return decoded;
    } catch (error) {
      throw new UnauthorizedError("Invalid or expired token");
    }
  }
}
