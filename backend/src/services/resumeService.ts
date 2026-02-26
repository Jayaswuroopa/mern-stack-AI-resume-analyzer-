/**
 * Resume analysis business logic.
 * Handles extracting text from PDF files, computing skills matches, and persisting results.
 */

import fs from "fs/promises";
import pdfParse from "pdf-parse";
import type { IResumeAnalysis } from "../models/ResumeAnalysis";
import { ResumeAnalysis } from "../models/ResumeAnalysis";
import { CORE_SKILLS, BONUS_SKILLS } from "../config/skills";

/**
 * Reads a PDF file and returns its raw text content.
 * We delete the temporary file after reading to avoid leaking disk space.
 */
async function extractTextFromPdf(filePath: string): Promise<string> {
  const buffer = await fs.readFile(filePath);
  const result = await pdfParse(buffer);
  await fs.unlink(filePath).catch(() => undefined);
  return result.text ?? "";
}

/**
 * Computes which skills are present in the resume text and calculates a score.
 * We use simple keyword matching for robustness and speed.
 */
function analyzeSkills(text: string): { skillsMatched: string[]; missingSkills: string[]; score: number; summary: string } {
  const normalized = text.toLowerCase();

  const coreMatched = CORE_SKILLS.filter((skill) => normalized.includes(skill.toLowerCase()));
  const coreMissing = CORE_SKILLS.filter((skill) => !coreMatched.includes(skill));

  const bonusMatched = BONUS_SKILLS.filter((skill) => normalized.includes(skill.toLowerCase()));

  const coreScore = (coreMatched.length / CORE_SKILLS.length) * 80;
  const bonusScore = (bonusMatched.length / BONUS_SKILLS.length || 1) * 20;
  const score = Math.round(Math.min(100, coreScore + bonusScore));

  const summary =
    score >= 80
      ? "Strong match for the targeted skills."
      : score >= 50
        ? "Moderate match; consider adding more detail on missing skills."
        : "Limited match; your resume may need significant improvement for these skills.";

  const skillsMatched = [...new Set([...coreMatched, ...bonusMatched])];
  const missingSkills = coreMissing;

  return { skillsMatched, missingSkills, score, summary };
}

/**
 * Performs full resume analysis and persists the result.
 * Returns the saved document so controllers can send it to clients.
 */
export async function analyzeAndSaveResume(params: {
  userId: string;
  filePath: string;
  originalFileName: string;
}): Promise<IResumeAnalysis> {
  const text = await extractTextFromPdf(params.filePath);
  const { skillsMatched, missingSkills, score, summary } = analyzeSkills(text);

  const analysis = await ResumeAnalysis.create({
    user: params.userId,
    originalFileName: params.originalFileName,
    skillsMatched,
    missingSkills,
    score,
    summary
  });

  return analysis;
}

/**
 * Returns all previous analyses for a specific user, newest first.
 */
export async function getUserHistory(userId: string): Promise<IResumeAnalysis[]> {
  return ResumeAnalysis.find({ user: userId }).sort({ createdAt: -1 }).lean();
}

