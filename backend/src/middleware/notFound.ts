/**
 * Middleware that handles requests to unknown routes.
 * By responding here, we ensure clients always receive a structured 404 response instead of default HTML.
 */

import type { Request, Response, NextFunction } from "express";

/**
 * Sends a JSON 404 response for any route that was not matched earlier in the chain.
 */
export function notFound(_req: Request, res: Response, _next: NextFunction): void {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
}

