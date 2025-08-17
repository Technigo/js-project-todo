import React from "react";
import Task from "./Task";
import { useNoteStore } from "../store";
import "./TaskList.css";

const TaskList = () => {
  const { todos } = useNoteStore();
  return (
    <div className="taskList">
      {todos.map((todo) => (
        <Task key={`${todo.date}-${todo.text}`} todo={todo} />
      ))}
    </div>
  );
};

export default TaskList;
