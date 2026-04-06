import { Link, NavLink, Outlet } from "react-router-dom";

const navItemClass = ({ isActive }) =>
  `flex items-center rounded-xl px-4 py-3 text-sm font-medium transition ${
    isActive
      ? "bg-indigo-600 text-white shadow-sm"
      : "text-slate-700 hover:bg-white hover:text-indigo-700"
  }`;

function Layout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1500px]">
        <aside className="hidden w-72 border-r border-slate-200 bg-slate-50 p-6 lg:block">
          <Link to="/" className="mb-8 block text-2xl font-bold text-indigo-700">
            ProjectFlow
          </Link>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-500">Workspace</p>
          <nav className="space-y-2">
            <NavLink to="/" end className={navItemClass}>
              Dashboard
            </NavLink>
            <NavLink to="/projects" className={navItemClass}>
              Projects
            </NavLink>
            <NavLink to="/kanban" className={navItemClass}>
              Kanban
            </NavLink>
          </nav>
        </aside>
        <div className="flex-1">
          <header className="border-b border-slate-200 bg-white">
            <div className="flex items-center justify-between px-4 py-4 lg:px-8">
              <div>
                <h1 className="text-xl font-bold text-slate-800">Project Management System</h1>
                <p className="text-sm text-slate-500">Track projects, tasks, and team activity</p>
              </div>
              <div className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
                Team Workspace
              </div>
            </div>
            <nav className="flex gap-2 overflow-x-auto px-4 pb-3 lg:hidden">
              <NavLink to="/" end className={navItemClass}>
                Dashboard
              </NavLink>
              <NavLink to="/projects" className={navItemClass}>
                Projects
              </NavLink>
              <NavLink to="/kanban" className={navItemClass}>
                Kanban
              </NavLink>
            </nav>
          </header>
          <main className="px-4 py-6 lg:px-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default Layout;
