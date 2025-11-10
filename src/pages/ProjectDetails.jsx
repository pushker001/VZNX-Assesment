import { useParams, Link } from "react-router-dom";
import { useState, useMemo } from "react";
import { useStore } from "../store";
import TaskItem from "../components/TaskItem";
import EmptyState from "../components/EmptyState";
import ProgressBar from "../components/ProgressBar";

export default function ProjectDetails() {
  const { id } = useParams();
  const { projects, tasks, team, addTask } = useStore();
  const project = projects.find(p => p.id === id);
  const projectTasks = useMemo(() => tasks.filter(t => t.projectId === id), [tasks, id]);
  const [taskName, setTaskName] = useState("");
  const [assignee, setAssignee] = useState("");

  if (!project) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
        <p className="text-slate-600">Project not found.</p>
        <Link className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium" to="/">
          ← Back to Projects
        </Link>
      </div>
    );
  }

  const onAddTask = (e) => {
    e.preventDefault();
    if (!taskName.trim()) return;
    addTask(id, taskName.trim(), assignee || undefined);
    setTaskName("");
    setAssignee("");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-800">{project.name}</h2>
            <div className="flex items-center gap-3">
              <div className="flex-1 min-w-48">
                <ProgressBar value={project.progress} />
              </div>
              <span className="text-sm font-medium text-slate-600 min-w-12">{project.progress}%</span>
              <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                project.status === "Completed" ? "bg-emerald-100 text-emerald-700" :
                project.status === "In Progress" ? "bg-amber-100 text-amber-700" :
                "bg-slate-100 text-slate-600"
              }`}>
                {project.status}
              </span>
            </div>
          </div>
          <Link className="text-slate-500 hover:text-indigo-600 font-medium transition-colors" to="/">
            ← Back
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Add New Task</h3>
        <form className="grid gap-4 md:grid-cols-3" onSubmit={onAddTask}>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-2">Task name</label>
            <input 
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" 
              placeholder="e.g., Elevation study"
              value={taskName} 
              onChange={e => setTaskName(e.target.value)} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Assign to</label>
            <select 
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" 
              value={assignee} 
              onChange={e => setAssignee(e.target.value)}
            >
              <option value="">Unassigned</option>
              {team.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </div>
          <div className="md:col-span-3">
            <button 
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors" 
              type="submit"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>

      {projectTasks.length === 0 ? (
        <EmptyState title="No tasks yet for this project." />
      ) : (
        <div className="space-y-3">
          {projectTasks.map(t => <TaskItem key={t.id} task={t} team={team} />)}
        </div>
      )}
    </div>
  );
}
