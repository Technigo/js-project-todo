import React from "react";
import { useNoteStore } from "../store";
import moment from "moment";

import "./Task.css";

const Task = ({ todo }) => {
  const { toggleChecked, removeTask } = useNoteStore();

  const toggle = (todo) => {
    toggleChecked(todo.text, todo.date);
  };

  return (
    <div className={todo.checked ? "taskBox taskDone" : "taskBox"}>
      <div className="taskMain">
        <span>{todo.text}</span>
        <label>Done
          <input
            type="checkbox"
            checked={todo.checked}
            onChange={() => toggle(todo)}
          />
        </label>
      </div>
      <div className="taskDetails">
        <span>{moment(todo.date).fromNow()}</span>
        <button
          className="removeButton"
          onClick={() => {
            removeTask(todo.text, todo.date);
          }}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default Task;
