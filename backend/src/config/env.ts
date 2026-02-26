/**
 * Centralized environment variable access for the backend.
 * This file isolates all direct `process.env` usage so configuration is easy to manage and test.
 */

import dotenv from "dotenv";

// Load variables from .env file in development environments.
dotenv.config();

/**
 * Typed configuration object for the application.
 * Using a typed object here helps catch missing configuration at compile time where possible.
 */
export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: parseInt(process.env.PORT ?? "5000", 10),
  mongoUri: process.env.MONGODB_URI ?? "",
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET ?? "",
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET ?? "",
  accessTokenExpiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN ?? "15m",
  refreshTokenExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN ?? "7d",
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173",
  openAiApiKey: process.env.OPENAI_API_KEY ?? ""
};

/**
 * Helper function to assert that all mandatory environment variables are present.
 * We fail fast at startup instead of discovering configuration errors at runtime.
 */
export function validateEnv(): void {
  const missing: string[] = [];

  if (!env.mongoUri) missing.push("MONGODB_URI");
  if (!env.jwtAccessSecret) missing.push("JWT_ACCESS_SECRET");
  if (!env.jwtRefreshSecret) missing.push("JWT_REFRESH_SECRET");
  // OPENAI_API_KEY is only required for interview evaluation; server can start without it for auth/resume.
  // if (!env.openAiApiKey) missing.push("OPENAI_API_KEY");

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
}

