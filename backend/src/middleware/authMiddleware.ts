/**
 * Authentication middleware: verifies JWT access token and attaches user to request.
 */

import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwtUtils";
import { AppError } from "../utils/AppError";

export interface AuthRequest extends Request {
  user?: { userId: string; email: string; role: string };
}

/**
 * Reads Bearer token from Authorization header, verifies it, and sets req.user.
 * Calls next with 401 if token is missing or invalid.
 */
export function authMiddleware(req: AuthRequest, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) {
    next(new AppError("Authentication required", 401));
    return;
  }
  try {
    const payload = verifyAccessToken(token);
    req.user = { userId: payload.userId, email: payload.email, role: payload.role };
    next();
  } catch {
    next(new AppError("Invalid or expired token", 401));
  }
}
