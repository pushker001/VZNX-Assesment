import { useMemo, useState } from "react";
import { useStore } from "../store";
import TeamCapacityBar from "../components/TeamCapacityBar";
import EmptyState from "../components/EmptyState";

export default function Team() {
  const { team, tasks, addMember, removeMember } = useStore();
  const [name, setName] = useState("");

  const counts = useMemo(() => {
    const map = Object.create(null);
    for (const u of team) map[u.id] = 0;
    for (const t of tasks) if (t.assignedTo && map[t.assignedTo] !== undefined) map[t.assignedTo]++;
    return map;
  }, [team, tasks]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addMember(name.trim());
    setName("");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <form className="flex flex-col md:flex-row gap-3" onSubmit={handleAdd}>
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-700 mb-2">Add team member</label>
            <input 
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" 
              placeholder="e.g., Priya Sharma"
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

      {team.length === 0 ? (
        <EmptyState title="No team members yet." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {team.map(u => (
            <div key={u.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-800 text-lg">{u.name}</h3>
                <button 
                  className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-md hover:bg-red-50" 
                  onClick={() => removeMember(u.id)}
                  title="Remove member"
                >
                  ✕
                </button>
              </div>
              <TeamCapacityBar count={counts[u.id] ?? 0} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
