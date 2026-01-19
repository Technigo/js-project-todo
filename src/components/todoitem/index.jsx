import React from 'react';
import { useTodoStore } from '../../store/todoStore';
import { motion } from 'framer-motion';

const TodoItem = ({ todo }) => {
  const { removeTodo, toggleTodo } = useTodoStore();

  const variants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 },
  };

  return (
    <motion.li
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="todo-item"
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="todo-checkbox"
      />
      <span className={`todo-text ${todo.completed ? 'todo-text-completed' : ''}`}>
        {todo.text}
      </span>
      <button
        onClick={() => toggleTodo(todo.id)}
        className={`btn btn-sm ${todo.completed ? 'btn-success' : 'btn-info'}`}
      >
        {todo.completed ? '✓ Done' : 'Complete'}
      </button>
      <button
        onClick={() => removeTodo(todo.id)}
        className="btn btn-sm btn-error"
      >
        ✕ Delete
      </button>
    </motion.li>
  );
};

export default TodoItem;