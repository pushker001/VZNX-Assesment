import { Link } from "react-router-dom";
import ProgressBar from "./ProgressBar";

export default function ProjectCard({ p, onDelete, onEditProgress }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <h3 className="font-semibold text-slate-800 text-lg">{p.name}</h3>
          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
            p.status === "Completed" ? "bg-emerald-100 text-emerald-700" :
            p.status === "In Progress" ? "bg-amber-100 text-amber-700" :
            "bg-slate-100 text-slate-600"
          }`}>
            {p.status}
          </span>
        </div>
        <button 
          className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-md hover:bg-red-50" 
          onClick={() => onDelete(p.id)}
        >
          ✕
        </button>
      </div>
      
      <div className="space-y-2">
        <ProgressBar value={p.progress} />
        <div className="text-sm font-medium text-slate-600">{p.progress}% complete</div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <Link 
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-center" 
          to={`/project/${p.id}`}
        >
          Open Project
        </Link>
        <input
          type="number"
          min={0}
          max={100}
          defaultValue={p.progress}
          className="w-16 px-2 py-1 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          onBlur={(e) => onEditProgress(p.id, Number(e.target.value))}
          title="Manual progress update"
        />
      </div>
    </div>
  );
}
