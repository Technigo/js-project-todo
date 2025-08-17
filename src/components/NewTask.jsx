import React, { useState } from "react";
import { useNoteStore } from "../store";
import "./NewTask.css";

const NewTask = () => {
  const [toDo, setToDo] = useState("");

  const { addNewTask } = useNoteStore();

  const addToDo = () => {
    if (toDo) {
      addNewTask(toDo);
    }
    setToDo("");
  };

  return (
    <form className="toDoBox" onSubmit={(ev) => ev.preventDefault()}>
      <label htmlFor="toDoArea">Add your task!</label>
      <input
        className="toDoArea"
        id="toDoArea"
        type="text"
        value={toDo}
        onChange={(ev) => setToDo(ev.target.value)}
      />
      <button onClick={addToDo} className="addToDoButton">
        Add
      </button>
    </form>
  );
};

export default NewTask;
