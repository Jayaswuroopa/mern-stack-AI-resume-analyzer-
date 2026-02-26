/**
 * Multer configuration for handling resume PDF uploads.
 * We store files temporarily on disk so we can feed them into the PDF parser.
 */

import multer from "multer";
import path from "path";
import fs from "fs";
import type { Request } from "express";

const uploadsRoot = path.join(process.cwd(), "uploads", "resumes");

// Ensure the upload directory exists at startup.
if (!fs.existsSync(uploadsRoot)) {
  fs.mkdirSync(uploadsRoot, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsRoot);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${uniqueSuffix}-${file.originalname}`);
  }
});

/**
 * File filter that only accepts PDF resumes.
 */
function pdfFileFilter(_req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback): void {
  if (file.mimetype !== "application/pdf") {
    cb(new Error("Only PDF resumes are allowed"));
    return;
  }
  cb(null, true);
}

/**
 * Configured Multer instance for single-resume uploads.
 * Controllers can use `uploadResume.single("resume")` in route definitions.
 */
export const uploadResume = multer({ storage, fileFilter: pdfFileFilter });

