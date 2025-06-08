import React from "react";
import { useNoteStore } from "../store";

const StatusBar = () => {
  const { todos, checkAllTasks, removeAllDoneTasks } = useNoteStore();

  return (
    <div>
      <span>{todos.lenght} tasks</span>
      <button onClick={checkAllTasks}>Complete All</button>
      <button onClick={removeAllDoneTasks}>Clear Completed</button>
    </div>
  );
};

export default StatusBar;
