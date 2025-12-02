import React, { useState } from 'react';

const TaskForm = ({ addTask }) => {
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState('Medium');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        addTask({ title, priority });
        setTitle('');
        setPriority('Medium');
    };

    return (
        <form onSubmit={handleSubmit} className="mb-8 bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-500">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Add New Task</h2>
            <div className="flex flex-col gap-4">
                <div>
                    <label htmlFor="taskTitle" className="block text-sm font-medium text-gray-700 mb-1">
                        Task Title
                    </label>
                    <input
                        id="taskTitle"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="What needs to be done?"
                        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="taskPriority" className="block text-sm font-medium text-gray-700 mb-1">
                        Priority
                    </label>
                    <div className="flex gap-2">
                        {['High', 'Medium', 'Low'].map((p) => (
                            <button
                                key={p}
                                type="button"
                                onClick={() => setPriority(p)}
                                className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${priority === p
                                        ? p === 'High'
                                            ? 'bg-red-500 text-white shadow-lg scale-105'
                                            : p === 'Medium'
                                                ? 'bg-yellow-500 text-white shadow-lg scale-105'
                                                : 'bg-green-500 text-white shadow-lg scale-105'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
                <button
                    type="submit"
                    className="mt-2 w-full bg-blue-600 text-white py-3 px-6 rounded-md font-bold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all transform active:scale-95"
                >
                    Add Task
                </button>
            </div>
        </form>
    );
};

export default TaskForm;
