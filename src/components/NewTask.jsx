import React, { useState } from "react";

const NewTask = () => {
  const [toDo, setToDo] = useState("");

  const addToDo = () => {
    console.log("sending post");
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
