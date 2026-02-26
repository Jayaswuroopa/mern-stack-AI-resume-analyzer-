/**
 * Fallback 404 page.
 * This page is shown when the user navigates to a route that does not exist.
 */

import { Link } from "react-router-dom";

/**
 * Renders a simple not-found message with a link back to the dashboard or login.
 */
export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-slate-50">
      <h1 className="mb-2 text-3xl font-semibold">404</h1>
      <p className="mb-4 text-sm text-slate-400">The page you are looking for could not be found.</p>
      <Link to="/dashboard" className="text-sm text-primary hover:underline">
        Go to dashboard
      </Link>
    </div>
  );
}

