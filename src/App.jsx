import React from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import ThemeToggle from './components/ThemeToggle';

const App = () => (
  <main>
    <ThemeToggle />
    <h1>PlainTasks</h1>
    <TaskForm />
    <TaskStats />
    <TaskList />
  </main>
);

export default App;
