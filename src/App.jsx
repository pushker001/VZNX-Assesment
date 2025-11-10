import { Link, NavLink, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ProjectDetails from "./pages/ProjectDetails";
import Team from "./pages/Team";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="border-b border-blue-100 bg-white/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold text-indigo-700 hover:text-indigo-800 transition-colors">
            VZNX – Studio Workspace
          </Link>
          <nav className="flex gap-6">
            <NavLink to="/" end className={({isActive}) => isActive ? "font-medium text-indigo-600 border-b-2 border-indigo-600 pb-1" : "text-slate-600 hover:text-indigo-600 transition-colors"}>Projects</NavLink>
            <NavLink to="/team" className={({isActive}) => isActive ? "font-medium text-indigo-600 border-b-2 border-indigo-600 pb-1" : "text-slate-600 hover:text-indigo-600 transition-colors"}>Team</NavLink>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/project/:id" element={<ProjectDetails/>} />
          <Route path="/team" element={<Team />} />
        </Routes>
      </main>

      <footer className="max-w-4xl mx-auto px-4 py-6 text-xs text-slate-400">
        Prototype for architecture studio workflows.
      </footer>
    </div>
  );
}
