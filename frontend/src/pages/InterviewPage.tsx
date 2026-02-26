/**
 * Mock interview page.
 * This page lets users select a question and submit a text answer to be evaluated by the AI.
 */

import { FormEvent, useState } from "react";
import { Button } from "../components/ui/Button";

/**
 * Renders a question selector, answer text area, and evaluation output placeholder.
 * Later this will connect to the interview API module.
 */
export function InterviewPage() {
  const [answer, setAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!answer.trim()) return;
    setIsSubmitting(true);
    // TODO: integrate with interviewApi to send answer to backend.
    setTimeout(() => {
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Mock Interview</h1>
      <p className="text-sm text-slate-400">
        Answer interview questions and get AI feedback on your technical depth and communication.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-4">
        <label className="block text-xs font-medium text-slate-300">
          Your answer
          <textarea
            className="mt-1 h-40 w-full rounded border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
        </label>
        <Button type="submit" disabled={isSubmitting || !answer.trim()}>
          {isSubmitting ? "Submitting..." : "Submit for evaluation"}
        </Button>
      </form>
    </div>
  );
}

