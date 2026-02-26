/**
 * Application-wide logger configuration using winston.
 * Centralizing logging here allows us to adjust log formats and transports without touching business logic.
 */

import winston from "winston";
import { env } from "./env";

const { combine, timestamp, printf, colorize } = winston.format;

// Define a human-readable log message format for easier debugging.
const logFormat = printf(({ level, message, timestamp: ts, stack }) => {
  return `${ts} [${level}]: ${stack ?? message}`;
});

/**
 * `logger` is used across the backend to record operational events and errors.
 * We use different formats in development and production for readability vs. log aggregation.
 */
export const logger = winston.createLogger({
  level: env.nodeEnv === "production" ? "info" : "debug",
  format: combine(timestamp(), logFormat),
  transports: [
    new winston.transports.Console({
      format: env.nodeEnv === "production" ? combine(timestamp(), logFormat) : combine(colorize(), timestamp(), logFormat)
    })
  ]
});

