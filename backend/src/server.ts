/**
 * Application entrypoint.
 * This file validates configuration, connects to MongoDB, and starts the HTTP server.
 */

import http from "http";
import { createApp } from "./app";
import { env, validateEnv } from "./config/env";
import { connectToDatabase } from "./config/db";
import { logger } from "./config/logger";

/**
 * Bootstraps and starts the Express HTTP server.
 * We keep this logic small and focused so that cross-cutting concerns remain in dedicated modules.
 */
async function bootstrap(): Promise<void> {
  try {
    validateEnv();
    await connectToDatabase();

    const app = createApp();
    const server = http.createServer(app);

    server.listen(env.port, () => {
      logger.info(`Server listening on port ${env.port}`);
    });
  } catch (error) {
    logger.error("Failed to start server", { error });
    process.exit(1);
  }
}

// Immediately invoke bootstrap when this module is executed.
void bootstrap();

