/**
 * MongoDB connection helper using Mongoose.
 * This module encapsulates connection logic so the rest of the app only deals with a simple `connectToDatabase` function.
 */

import mongoose from "mongoose";
import { env } from "./env";
import { logger } from "./logger";

/**
 * Connects Mongoose to the configured MongoDB URI.
 * We log connection events to make operational issues easy to diagnose.
 */
export async function connectToDatabase(): Promise<void> {
  try {
    await mongoose.connect(env.mongoUri);
    logger.info("Connected to MongoDB");
  } catch (error) {
    logger.error("Failed to connect to MongoDB", { error });
    // Fail fast on startup if the database is not reachable.
    process.exit(1);
  }
}

