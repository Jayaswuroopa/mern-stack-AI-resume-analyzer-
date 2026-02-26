/**
 * Resume analyzer API client.
 * Wraps calls to backend resume endpoints.
 */

import { apiClient } from "./apiClient";

export interface ResumeAnalysis {
  _id: string;
  originalFileName: string;
  skillsMatched: string[];
  missingSkills: string[];
  score: number;
  summary: string;
  createdAt: string;
}

/**
 * Uploads a resume PDF for analysis and returns the resulting analysis document.
 */
export async function uploadResume(file: File): Promise<ResumeAnalysis> {
  const formData = new FormData();
  formData.append("resume", file);
  const res = await apiClient.post("/resume/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return res.data.data as ResumeAnalysis;
}

/**
 * Fetches previous analyses for the current user.
 */
export async function getHistory(): Promise<ResumeAnalysis[]> {
  const res = await apiClient.get("/resume/history");
  return res.data.data as ResumeAnalysis[];
}

