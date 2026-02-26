/**
 * User dashboard page.
 * This page will display summary metrics and charts using Recharts.
 * For now it renders a simple placeholder layout wired to future data hooks.
 */

export function DashboardPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <p className="text-sm text-slate-400">
        This dashboard will show your average score, weakest topics, and performance trends over time.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <div className="text-xs text-slate-400">Average score</div>
          <div className="mt-2 text-2xl font-semibold">-</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <div className="text-xs text-slate-400">Weakest topic</div>
          <div className="mt-2 text-lg font-semibold">-</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <div className="text-xs text-slate-400">Total interviews</div>
          <div className="mt-2 text-2xl font-semibold">-</div>
        </div>
      </div>
    </div>
  );
}

