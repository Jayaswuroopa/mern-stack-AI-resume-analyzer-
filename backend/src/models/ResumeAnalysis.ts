/**
 * ResumeAnalysis Mongoose model.
 * Stores the results of analyzing a user's resume so we can show history and analytics.
 */

import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IResumeAnalysis extends Document {
  user: mongoose.Types.ObjectId;
  originalFileName: string;
  skillsMatched: string[];
  missingSkills: string[];
  score: number;
  summary: string;
  createdAt: Date;
}

const resumeAnalysisSchema = new Schema<IResumeAnalysis>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    originalFileName: { type: String, required: true },
    skillsMatched: { type: [String], required: true },
    missingSkills: { type: [String], required: true },
    score: { type: Number, required: true, min: 0, max: 100 },
    summary: { type: String, required: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const ResumeAnalysis: Model<IResumeAnalysis> = mongoose.model<IResumeAnalysis>(
  "ResumeAnalysis",
  resumeAnalysisSchema
);

