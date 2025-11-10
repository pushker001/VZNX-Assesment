import { useStore } from "../store";
import { clsx } from "clsx";

export default function TaskItem({ task, team }) {
  const toggleTask = useStore(s => s.toggleTask);
  const deleteTask = useStore(s => s.deleteTask);
  const reassignTask = useStore(s => s.reassignTask);

  return (
    <div className="flex items-center justify-between gap-3 p-4 border border-slate-200 rounded-xl bg-white shadow-sm">
      <label className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
        />
        <span className={clsx(
          "text-slate-800",
          task.completed && "line-through text-emerald-600"
        )}>
          {task.name}
        </span>
      </label>

      <div className="flex items-center gap-3">
        <select
          className="px-3 py-1 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 max-w-40"
          value={task.assignedTo || ""}
          onChange={(e) => reassignTask(task.id, e.target.value)}
        >
          <option value="">Unassigned</option>
          {team.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>

        <button 
          className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-md hover:bg-red-50" 
          onClick={() => deleteTask(task.id)}
          title="Delete task"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
