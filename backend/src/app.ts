/**
 * Express application bootstrap.
 * This file configures global middleware, security, CORS, routing, and error handling in one place.
 */

import express, { type Application } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { env } from "./config/env";
import { logger } from "./config/logger";
import { createApiRouter } from "./routes";
import { errorHandler } from "./middleware/errorHandler";
import { notFound } from "./middleware/notFound";

/**
 * Creates and configures the Express application instance.
 * Having a factory function makes it easy to reuse the app for tests without starting a server.
 */
export function createApp(): Application {
  const app = express();

  // Security headers help protect against well-known web vulnerabilities.
  app.use(helmet());

  // CORS is restricted to the configured client origin for safety.
  app.use(
    cors({
      origin: env.clientOrigin,
      credentials: true
    })
  );

  // Parse JSON and URL-encoded bodies used by most REST APIs.
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true }));

  // Parse cookies so we can read refresh tokens sent as httpOnly cookies.
  app.use(cookieParser());

  // HTTP request logging aids debugging and monitoring in all environments.
  app.use(
    morgan("dev", {
      stream: {
        // Write morgan logs through winston to centralize logging.
        write: (message: string) => logger.http?.(message.trim()) ?? logger.info(message.trim())
      }
    }) as unknown as express.RequestHandler
  );

  // Mount versioned API routes.
  app.use("/api/v1", createApiRouter());

  // 404 handler for unmatched routes.
  app.use(notFound);

  // Centralized error handler for consistent error responses.
  app.use(errorHandler);

  return app;
}

