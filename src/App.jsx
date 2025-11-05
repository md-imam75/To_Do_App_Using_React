import React, { useEffect, useState } from "react";
import AppHeader from "./components/AppHeader.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskItem from "./components/TaskItem.jsx";
import TaskList from "./components/TaskList.jsx";
import TaskFilter from "./components/TaskFilter.jsx";
const App = () => {
  const [task, setTask] = useState([]);

  const [filter, setFilter] = useState("all");

  const handleAddTask = (newTask) => {
    const updatedTask = [...task, newTask];
    setTask(updatedTask);
    localStorage.setItem("tasks", JSON.stringify(updatedTask));
  };

  const handleToggleComplete = (taskId) => {
    const updatedTasks = task.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    setTask(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const handleDeleteTask = (taskId) => {
    const updatedTasks = task.filter((task) => task.id !== taskId);
    setTask(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const filteredTasks = task.filter((task) => {
    if (filter === "all") return true;
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  const taskCounts = {
    all: task.length,
    completed: task.filter((task) => task.completed).length,
    pending: task.filter((task) => !task.completed).length,
  };
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTask(storedTasks);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <AppHeader />
        <TaskForm onAddTask={handleAddTask} />
        <TaskFilter
          currentFilter={filter}
          onFilterChange={setFilter}
          taskCounts={taskCounts}
        />

        <TaskList
          tasks={task}
          onToggleComplete={handleToggleComplete}
          onDeleteTask={handleDeleteTask}
        />
      </div>
    </div>
  );
};

export default App;
