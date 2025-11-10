import ProgressBar from "./ProgressBar";

export default function TeamCapacityBar({ count }) {
  // 5 tasks = 100% capacity
  const pct = Math.min(100, Math.round((count / 5) * 100));
  const color = count <= 2 ? "bg-green-600" : count <= 4 ? "bg-yellow-500" : "bg-red-600";

  return (
    <div className="w-full">
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="text-xs text-gray-500 mt-1">{count} tasks</div>
    </div>
  );
}
