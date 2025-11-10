export default function EmptyState({ title, action }) {
    return (
      <div className="text-center py-16 text-gray-500 border-2 border-dashed rounded-2xl">
        <p className="mb-4">{title}</p>
        {action}
      </div>
    );
  }
  