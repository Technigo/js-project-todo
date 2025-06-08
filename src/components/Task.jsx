import React from "react";
import { useNoteStore } from "../store";
import moment from "moment";

const Task = ({ todo }) => {
  const { toggleChecked, removeTask } = useNoteStore();

  const toggle = (todo) => {
    toggleChecked(todo.text, todo.date);
  };

  return (
    <div>
      <span>{todo.text}</span>
      <input
        type="checkbox"
        checked={todo.checked}
        onChange={() => toggle(todo)}
      />
      <span>{moment(todo.date).fromNow()}</span>
      <button
        onClick={() => {
          removeTask(todo.text, todo.date);
        }}
      >
        Remove
      </button>
    </div>
  );
};

export default Task;
