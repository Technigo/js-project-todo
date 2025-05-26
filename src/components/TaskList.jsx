import React from 'react';
import { useTaskStore } from '../store/taskStore';
import TaskItem from './TaskItem';

const TaskList = () => {
  const tasks = useTaskStore((state) => state.tasks);

  if (tasks.length === 0) {
    return <p className="stats">No tasks yet. Add one!</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
};

export default TaskList;
