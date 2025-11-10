import { useState } from "react";
import { useStore } from "../store";
import EmptyState from "../components/EmptyState";
import ProjectCard from "../components/ProjectCard";

export default function Dashboard() {
  const { projects, addProject, deleteProject, updateProject } = useStore();
  const [name, setName] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addProject(name.trim());
    setName("");
  };

  const handleEditProgress = (id, progress) => {
    const p = Math.max(0, Math.min(100, progress || 0));
    updateProject({ id, progress: p });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <form className="flex flex-col md:flex-row gap-3" onSubmit={handleAdd}>
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-700 mb-2">Add new project</label>
            <input 
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" 
              placeholder="e.g., Midtown Tower"
              value={name} 
              onChange={e => setName(e.target.value)} 
            />
          </div>
          <button 
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors self-end md:self-auto mt-2 md:mt-7" 
            type="submit"
          >
            Add
          </button>
        </form>
      </div>

      {projects.length === 0 ? (
        <EmptyState
          title="No projects yet. Create your first project to get started."
          action={<div className="text-sm text-gray-400">Use the form above.</div>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(p => (
            <ProjectCard
              key={p.id}
              p={p}
              onDelete={deleteProject}
              onEditProgress={handleEditProgress}
            />
          ))}
        </div>
      )}
    </div>
  );
}
