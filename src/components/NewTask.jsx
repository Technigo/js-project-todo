import React, { useState } from "react";
import { useNoteStore } from "../store";

const NewTask = () => {
  const [toDo, setToDo] = useState("");

  const { addNewTask } = useNoteStore();

  const addToDo = () => {
    if (toDo) {
      addNewTask(toDo);
    }
  };

  return (
    <form className="toDoBox" onSubmit={(ev) => ev.preventDefault()}>
      <label>Add you task!</label>
      <textarea
        className="toDoArea"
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
