import React from "react";
import { CheckCircle, Circle, Trash2 } from "lucide-react";

const TaskItem = ({ task, onToggleComplete, onDeleteTask }) => {
  if (!task) return null;

  const formattedDate = new Date(task.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "Asia/Dhaka",
  });

  return (
    <div
      className={`flex justify-between items-start bg-white rounded-md shadow-sm border-l-4 ${
        task.completed
          ? "border-green-500"
          : "border-gray-500 transition-all hover:shadow"
      }`}
    >
      <div className="flex items-start gap-3 flex-1 p-6">
        <button
          onClick={() => onToggleComplete(task.id)}
          className="mt-1 flex shrink-0 transition-transform duration-200 hover:scale-110 focus:outline-none"
          aria-label={
            task.completed ? "Mark as incomplete" : "Mark as complete"
          }
        >
          {task.completed ? (
            <CheckCircle className="h-5 w-5 text-green-500" />
          ) : (
            <Circle className="h-5 w-5 text-gray-500" />
          )}
        </button>

        <div className="flex-1">
          <h3
            className={`text-base font-medium ${
              task.completed ? "line-through text-gray-400" : "text-gray-900"
            }`}
          >
            {task.title}
          </h3>
          <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-500">
            <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
              {task.category}
            </span>

            <span
              className={`px-2 py-1 rounded-full ${
                task.priority === "High"
                  ? "bg-red-100 text-red-600"
                  : task.priority === "Medium"
                  ? "bg-yellow-100 text-yellow-600"
                  : "bg-green-100 text-green-600"
              }`}
            >
              {task.priority}
            </span>

            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              Created on {formattedDate}
            </span>

            <button
              className="text-gray-400 hover:text-red-500 transition-colors duration-200 focus:outline-none"
              aria-label="Delete Task"
              title="Delete Task"
              onClick={() => onDeleteTask(task.id)}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
