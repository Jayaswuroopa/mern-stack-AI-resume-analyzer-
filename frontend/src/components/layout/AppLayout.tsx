/**
 * Primary layout component for authenticated areas of the app.
 * This layout provides a sidebar navigation and renders child routes in the main content area.
 */

import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/**
 * `AppLayout` composes navigation, header, and the routed page content.
 * Centralizing the shell layout here keeps individual pages focused on feature content only.
 */
export function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/auth/login", { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-50">
      <aside className="w-64 border-r border-slate-800 bg-slate-900/60 p-4">
        <div className="mb-6 text-xl font-semibold text-primary">AI Interview Analyzer</div>
        <nav className="space-y-2 text-sm">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `block rounded px-3 py-2 ${
                isActive ? "bg-primary text-white" : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/resume"
            className={({ isActive }) =>
              `block rounded px-3 py-2 ${
                isActive ? "bg-primary text-white" : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            Resume Analyzer
          </NavLink>
          <NavLink
            to="/interview"
            className={({ isActive }) =>
              `block rounded px-3 py-2 ${
                isActive ? "bg-primary text-white" : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            Mock Interview
          </NavLink>

          {user?.role === "admin" && (
            <div className="mt-4 space-y-2">
              <div className="px-3 text-xs font-semibold uppercase text-slate-500">Admin</div>
              <NavLink
                to="/admin/questions"
                className={({ isActive }) =>
                  `block rounded px-3 py-2 ${
                    isActive ? "bg-primary text-white" : "text-slate-300 hover:bg-slate-800"
                  }`
                }
              >
                Questions
              </NavLink>
              <NavLink
                to="/admin/users"
                className={({ isActive }) =>
                  `block rounded px-3 py-2 ${
                    isActive ? "bg-primary text-white" : "text-slate-300 hover:bg-slate-800"
                  }`
                }
              >
                Users
              </NavLink>
              <NavLink
                to="/admin/analytics"
                className={({ isActive }) =>
                  `block rounded px-3 py-2 ${
                    isActive ? "bg-primary text-white" : "text-slate-300 hover:bg-slate-800"
                  }`
                }
              >
                Analytics
              </NavLink>
            </div>
          )}
        </nav>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900/40 px-6 py-3">
          <div className="text-sm text-slate-400">Welcome, {user?.name}</div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-500"
          >
            Logout
          </button>
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-950 px-6 py-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

