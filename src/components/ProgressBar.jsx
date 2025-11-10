export default function ProgressBar({ value = 0 }) {
    const v = Math.max(0, Math.min(100, value));
    const bgColor = v >= 100 ? "bg-emerald-500" : "bg-indigo-600";
    
    return (
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full ${bgColor}`} style={{ width: `${v}%` }} />
      </div>
    );
  }
  