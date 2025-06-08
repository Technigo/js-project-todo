import React from "react";
import Task from "./Task";
import { useNoteStore } from "../store";

const TaskList = () => {
  const { todos } = useNoteStore();
  return (
    <div>
      {todos.map((todo) => (
        <Task key={`${todo.date}-${todo.text}`} todo={todo} />
      ))}
    </div>
  );
};

export default TaskList;
