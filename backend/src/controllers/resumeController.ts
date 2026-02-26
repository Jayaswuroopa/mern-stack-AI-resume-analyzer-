/**
 * Resume analyzer HTTP controllers.
 * Orchestrates file upload handling, resume analysis, and response formatting.
 */

import type { Response, NextFunction } from "express";
import type { AuthRequest } from "../middleware/authMiddleware";
import * as resumeService from "../services/resumeService";
import { AppError } from "../utils/AppError";

/**
 * POST /resume/upload — analyze an uploaded resume PDF for the authenticated user.
 */
export async function uploadAndAnalyze(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) {
      throw new AppError("Authentication required", 401);
    }
    const file = (req as AuthRequest & { file?: Express.Multer.File }).file;
    if (!file) {
      throw new AppError("Resume file is required", 400);
    }

    const analysis = await resumeService.analyzeAndSaveResume({
      userId: req.user.userId,
      filePath: file.path,
      originalFileName: file.originalname
    });

    res.status(201).json({ success: true, data: analysis });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /resume/history — list previous resume analyses for the authenticated user.
 */
export async function getHistory(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) {
      throw new AppError("Authentication required", 401);
    }
    const history = await resumeService.getUserHistory(req.user.userId);
    res.json({ success: true, data: history });
  } catch (error) {
    next(error);
  }
}

