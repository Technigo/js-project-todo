import React from "react";
import { useNoteStore } from "../store";

import "./StatusBar.css";

const StatusBar = () => {
  const { todos, checkAllTasks, removeAllDoneTasks } = useNoteStore();

  return (
    <div className="statusBar">
      <span>{todos.length} tasks</span>
      <button className="actionButton" onClick={checkAllTasks}>
        Complete All
      </button>
      <button className="actionButton" onClick={removeAllDoneTasks}>
        Clear Completed
      </button>
    </div>
  );
};

export default StatusBar;
