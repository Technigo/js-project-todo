import React, { useState } from 'react';
import { useTodoStore } from './store/todoStore';
import TodoList from './components/todoList';
import './styles/globalStyles.css';
import './styles/components.css';

export const App = () => {
  const { addTodo } = useTodoStore();
  const [input, setInput] = useState('');

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (input.trim()) {
      addTodo(input.trim());
      setInput('');
    }
  };

  return (
    <div className="app-container" style={{ background: 'linear-gradient(135deg, #F3F4F6 0%, #FFFFFF 100%)' }}>
      <div className="app-content">
        <h1 className="app-title" style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Todo List
        </h1>
        <p className="app-subtitle">Stay organized with this personal todo app</p>

        <form onSubmit={handleAddTodo} className="todo-form">
          <div className="form-group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Add a new todo..."
              className="form-input"
            />
            <button type="submit" className="btn btn-primary">
              Add Todo
            </button>
          </div>
        </form>

        <div className="todo-container">
          <TodoList />
        </div>
      </div>
    </div>
  );
}
