/**
 * Admin questions management page.
 * This page will allow admins to create, edit, and delete interview questions.
 */

/**
 * Renders a placeholder table for interview questions.
 * We keep the UI stubbed so we can later bind it to admin API endpoints.
 */
export function AdminQuestionsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Manage Questions</h1>
      <p className="text-sm text-slate-400">
        Here admins will manage the pool of interview questions available to candidates.
      </p>
      <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-300">
        Question table will go here.
      </div>
    </div>
  );
}

