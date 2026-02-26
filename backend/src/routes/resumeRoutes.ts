/**
 * Resume analyzer routes mounted at /api/v1/resume.
 */

import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { uploadResume } from "../middleware/multerConfig";
import * as resumeController from "../controllers/resumeController";

export const resumeRoutes = Router();

// Upload and analyze a single PDF resume.
resumeRoutes.post(
  "/upload",
  authMiddleware,
  uploadResume.single("resume"),
  resumeController.uploadAndAnalyze
);

// Fetch history of analyses for the current user.
resumeRoutes.get("/history", authMiddleware, resumeController.getHistory);

