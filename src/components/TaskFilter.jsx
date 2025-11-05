import React from "react";

const TaskFilter = ({ currentFilter, onFilterChange, taskCounts }) => {
  const baseClass =
    "px-4 py-1 rounded-full text-sm font-medium border transition";

  return (
    <div className="flex justify-center flex-wrap gap-4 mb-6">
      <button
        className={`${baseClass} ${
          currentFilter === "all"
            ? "bg-red-600 text-white border-red-600"
            : "bg-white text-gray-800 hover:bg-gray-100"
        }`}
        onClick={() => onFilterChange("all")}
      >
        All ({taskCounts.all})
      </button>

      <button
        className={`${baseClass} ${
          currentFilter === "completed"
            ? "bg-red-600 text-white border-red-600"
            : "bg-white text-gray-800 hover:bg-gray-100"
        }`}
        onClick={() => onFilterChange("completed")}
      >
        Completed ({taskCounts.completed})
      </button>

      <button
        className={`${baseClass} ${
          currentFilter === "pending"
            ? "bg-red-600 text-white border-red-600"
            : "bg-white text-gray-800 hover:bg-gray-100"
        }`}
        onClick={() => onFilterChange("pending")}
      >
        Pending ({taskCounts.pending})
      </button>
    </div>
  );
};

export default TaskFilter;
