import React from 'react';
import { useTaskStore } from '../store/taskStore';

const TaskStats = () => {
  const tasks = useTaskStore((state) => state.tasks);
  const clearCompleted = useTaskStore((state) => state.clearCompleted);
  const remaining = tasks.filter((task) => !task.isCompleted).length;

  return (
    <div className="stats">
      <p>Tasks left: {remaining}</p>
      <button
        onClick={clearCompleted}
        style={{
          backgroundColor: 'var(--soft-danger)',
          color: '#ffffff',
          padding: '0.5rem 1rem',
          border: 'none',
          borderRadius: 'var(--radius)',
          cursor: 'pointer',
          transition: 'background-color 0.2s ease'
        }}
        onMouseOver={(e) => e.target.style.backgroundColor = 'var(--soft-danger-hover)'}
        onMouseOut={(e) => e.target.style.backgroundColor = 'var(--soft-danger)'}
      >
        Clear completed
      </button>
    </div>
  );
};

export default TaskStats;
