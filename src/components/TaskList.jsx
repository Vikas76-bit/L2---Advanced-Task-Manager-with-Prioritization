import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, toggleTask, deleteTask }) => {
    if (tasks.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500">
                <p className="text-xl">No tasks found.</p>
                <p className="text-sm">Add a new task to get started!</p>
            </div>
        );
    }

    return (
        <div className="w-full">
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    toggleTask={toggleTask}
                    deleteTask={deleteTask}
                />
            ))}
        </div>
    );
};

export default TaskList;
