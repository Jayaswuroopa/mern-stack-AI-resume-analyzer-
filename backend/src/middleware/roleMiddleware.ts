/**
 * Role-based access middleware: ensures the authenticated user has the required role.
 */

import { Response, NextFunction } from "express";
import { AuthRequest } from "./authMiddleware";
import { AppError } from "../utils/AppError";

/**
 * Restricts access to users with the given role (e.g. "admin").
 * Must be used after authMiddleware so req.user is set.
 */
export function roleMiddleware(requiredRole: string) {
  return (req: AuthRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(new AppError("Authentication required", 401));
      return;
    }
    if (req.user.role !== requiredRole) {
      next(new AppError("Forbidden", 403));
      return;
    }
    next();
  };
}
