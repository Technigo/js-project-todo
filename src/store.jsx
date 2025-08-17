import moment from "moment";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useNoteStore = create( persist( (set) => {
  return {
    todos: [
      {
        text: "test",
        date: moment.now(),
        checked: false,
      },
      {
        text: "test2",
        date: moment.now(),
        checked: true,
      },
    ],
    addNewTask: (newTodo) =>
      set((state) => {
        const newTodos = [...state.todos];
        newTodos.push({ text: newTodo, date: moment.now(), checked: false });
        return { todos: newTodos };
      }),
    removeTask: (todotext, date) =>
      set((state) => {
        const newTodos = [];
        for (const index in state.todos) {
          const todo = state.todos[index];
          if (todotext === todo.text && date === todo.date) {
            // skip
          } else {
            newTodos.push(todo);
          }
        }
        return { todos: newTodos };
      }),
    toggleChecked: (todotext, date) =>
      set((state) => {
        const newTodos = [];
        for (const index in state.todos) {
          const todo = state.todos[index];
          if (todotext === todo.text && date === todo.date) {
            newTodos.push({
              text: todo.text,
              date: todo.date,
              checked: !todo.checked,
            });
          } else {
            newTodos.push(todo);
          }
        }
        return { todos: newTodos };
      }),
    checkAllTasks: () =>
      set((state) => {
        const newTodos = [];
        for (const index in state.todos) {
          const todo = state.todos[index];
          newTodos.push({
            text: todo.text,
            date: todo.date,
            checked: true,
          });
        }
        return { todos: newTodos };
      }),
    removeAllDoneTasks: () =>
      set((state) => {
        const newTodos = [];
        for (const index in state.todos) {
          const todo = state.todos[index];
          if (todo.checked === false) {
            newTodos.push(todo);
          }
        }
        return { todos: newTodos };
      }),
  };
}, {
  name: 'todo-tasks'
}
));
