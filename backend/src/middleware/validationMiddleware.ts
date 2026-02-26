/**
 * Middleware that runs express-validator and converts validation errors to AppError.
 */

import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";
import { AppError } from "../utils/AppError";

/**
 * If any validation chain failed, throws AppError with 400 and first error message.
 */
export function runValidation(req: Request, _res: Response, next: NextFunction): void {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const first = errors.array({ onlyFirstError: true })[0];
    const message = first && "msg" in first ? String(first.msg) : "Validation failed";
    next(new AppError(message, 400));
    return;
  }
  next();
}
