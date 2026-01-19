import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTodoStore } from '../../store/todoStore';
import TodoItem from '../todoitem';

const TodoList = () => {
  const { todos } = useTodoStore();

  if (todos.length === 0) {
    return (
      <div className="todo-list-empty">
        <p>No todos yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <motion.ul
      className="todo-list"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <AnimatePresence>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </AnimatePresence>
    </motion.ul>
  );
};

export default TodoList;
