/**
 * Root router for API v1.
 * This module wires feature-specific routers together under a common `/api/v1` prefix.
 */

import { Router } from "express";
import { authRoutes } from "./authRoutes";
import { resumeRoutes } from "./resumeRoutes";

/**
 * Creates and returns the root API router.
 * We expose a factory function to keep the router easy to test and extend.
 */
export function createApiRouter(): Router {
  const router = Router();

  router.get("/health", (_req, res) => {
    res.json({ success: true, message: "API is healthy" });
  });

  router.use("/auth", authRoutes);
  router.use("/resume", resumeRoutes);

  return router;
}

