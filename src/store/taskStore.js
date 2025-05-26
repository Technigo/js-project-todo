import { create } from 'zustand';

const getStoredTasks = () => {
  const stored = localStorage.getItem('tasks');
  return stored ? JSON.parse(stored) : [];
};

export const useTaskStore = create((set) => ({
  tasks: getStoredTasks(),

  addTask: (title) => {
    const newTask = {
      id: Date.now(),
      title,
      isCompleted: false,
      createdAt: new Date().toISOString(),
    };
    set((state) => {
      const updatedTasks = [newTask, ...state.tasks];
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      return { tasks: updatedTasks };
    });
  },

  toggleTask: (id) =>
    set((state) => {
      const updatedTasks = state.tasks.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      );
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      return { tasks: updatedTasks };
    }),

  removeTask: (id) =>
    set((state) => {
      const updatedTasks = state.tasks.filter((task) => task.id !== id);
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      return { tasks: updatedTasks };
    }),

  clearCompleted: () =>
    set((state) => {
      const updatedTasks = state.tasks.filter((task) => !task.isCompleted);
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      return { tasks: updatedTasks };
    }),
}));
