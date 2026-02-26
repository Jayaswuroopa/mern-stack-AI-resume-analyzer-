/**
 * Centralized Express error-handling middleware.
 * This middleware translates thrown errors into consistent JSON responses and logs them.
 */

import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { logger } from "../config/logger";
import { env } from "../config/env";

/**
 * Express error handler that formats errors and sends a JSON response.
 * We use `AppError` to represent expected failures and treat all other errors as 500s.
 */
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  let error = err;

  if (!(error instanceof AppError)) {
    // Wrap unknown errors so that the response format stays consistent.
    error = new AppError("Internal server error", 500, false);
    logger.error("Unhandled error", { err });
  }

  const appError = error as AppError;

  const responseBody: Record<string, unknown> = {
    success: false,
    message: appError.message
  };

  // Only include stack traces in non-production environments to avoid leaking internals.
  if (env.nodeEnv !== "production" && appError.isOperational === false) {
    responseBody.stack = (err as Error).stack;
  }

  res.status(appError.statusCode).json(responseBody);
}

