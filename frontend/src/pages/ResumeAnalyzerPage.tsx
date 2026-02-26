/**
 * Resume analyzer page.
 * This page lets users upload a PDF resume and view the resulting analysis.
 */

import { FormEvent, useEffect, useState } from "react";
import { Button } from "../components/ui/Button";
import * as resumeApi from "../services/resumeApi";

/**
 * Renders a file upload form for resume PDFs and shows placeholder analysis results.
 * Later this will call the backend resume API; for now we focus on the UX structure.
 */
export function ResumeAnalyzerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [latestAnalysis, setLatestAnalysis] = useState<resumeApi.ResumeAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load most recent analysis on page load so users see history immediately.
    void (async () => {
      try {
        const history = await resumeApi.getHistory();
        setLatestAnalysis(history[0] ?? null);
      } catch {
        // Ignore history errors; page still works for new uploads.
      }
    })();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setIsSubmitting(true);
    setError(null);
    try {
      const analysis = await resumeApi.uploadResume(file);
      setLatestAnalysis(analysis);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze resume. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Resume Analyzer</h1>
      <p className="text-sm text-slate-400">
        Upload your PDF resume to get an AI-backed skills match score and suggestions.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-4">
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="block w-full text-sm text-slate-300 file:mr-4 file:rounded file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-primary-dark"
        />
        <Button type="submit" disabled={!file || isSubmitting}>
          {isSubmitting ? "Analyzing..." : "Upload & Analyze"}
        </Button>
        {error && <p className="text-xs text-red-500">{error}</p>}
      </form>

      {latestAnalysis && (
        <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-900/60 p-4 text-sm">
          <div className="text-xs text-slate-400">Latest analysis</div>
          <div className="text-slate-200">
            <span className="font-semibold">{latestAnalysis.originalFileName}</span>{" "}
            <span className="text-xs text-slate-500">
              ({new Date(latestAnalysis.createdAt).toLocaleString()})
            </span>
          </div>
          <div className="text-lg font-semibold">Score: {latestAnalysis.score}/100</div>
          <div className="text-slate-300">{latestAnalysis.summary}</div>
          <div className="mt-2 grid gap-4 md:grid-cols-2">
            <div>
              <div className="text-xs font-semibold uppercase text-slate-400">Skills matched</div>
              <div className="mt-1 text-xs text-slate-200">
                {latestAnalysis.skillsMatched.length > 0 ? latestAnalysis.skillsMatched.join(", ") : "None detected"}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase text-slate-400">Missing core skills</div>
              <div className="mt-1 text-xs text-slate-200">
                {latestAnalysis.missingSkills.length > 0 ? latestAnalysis.missingSkills.join(", ") : "None"}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

