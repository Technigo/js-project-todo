import React from 'react';
import { useTaskStore } from '../store/taskStore';
import { formatDate } from '../utils/formatDate';

const TaskItem = ({ task }) => {
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const removeTask = useTaskStore((state) => state.removeTask);

  return (
    <li>
      <div className="task-header">
        <label className={`task-title ${task.isCompleted ? 'completed' : ''}`}>
          <input
            type="checkbox"
            checked={task.isCompleted}
            onChange={() => toggleTask(task.id)}
            aria-label={`Toggle task "${task.title}"`}
            style={{ marginRight: '0.5rem' }}
          />
          {task.title}
        </label>
        <button
          className="delete"
          onClick={() => removeTask(task.id)}
          aria-label={`Delete task "${task.title}"`}
        >
          ×
        </button>
      </div>
      <div className="task-meta">
        {task.isCompleted ? 'Completed' : 'Ongoing'} • {formatDate(task.createdAt)}
      </div>
    </li>
  );
};

export default TaskItem;
