import React, { useState } from 'react';
import { useTaskStore } from '../store/taskStore';

const TaskForm = () => {
  const [input, setInput] = useState('');
  const addTask = useTaskStore((state) => state.addTask);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      addTask(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a task"
        aria-label="New task"
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default TaskForm;
