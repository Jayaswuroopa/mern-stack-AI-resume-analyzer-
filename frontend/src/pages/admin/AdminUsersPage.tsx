/**
 * Admin users page.
 * This page will show a list of users and their roles for administrative oversight.
 */

/**
 * Renders a placeholder layout for user list management.
 */
export function AdminUsersPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Users</h1>
      <p className="text-sm text-slate-400">Admins can view all registered users and their roles here.</p>
      <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-300">
        Users table will go here.
      </div>
    </div>
  );
}

