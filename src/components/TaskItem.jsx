import React from 'react';

const TaskItem = ({ task, toggleTask, deleteTask }) => {
  const priorityColors = {
    High: 'bg-red-100 border-red-500 text-red-700',
    Medium: 'bg-yellow-100 border-yellow-500 text-yellow-700',
    Low: 'bg-green-100 border-green-500 text-green-700',
  };

  return (
    <div
      className={`flex items-center justify-between p-4 mb-3 border-l-4 rounded shadow-sm transition-all hover:shadow-md ${
        priorityColors[task.priority]
      } ${task.completed ? 'opacity-60' : ''}`}
    >
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
        />
        <div className="flex flex-col">
          <span
            className={`text-lg font-medium ${
              task.completed ? 'line-through text-gray-500' : 'text-gray-800'
            }`}
          >
            {task.title}
          </span>
          <span className="text-xs font-bold uppercase tracking-wide opacity-80">
            {task.priority} Priority
          </span>
        </div>
      </div>
      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors"
        aria-label="Delete task"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </div>
  );
};

export default TaskItem;
