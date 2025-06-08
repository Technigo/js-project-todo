import React, { useState } from "react";

const Task = () => {
  const [checked, setChecked] = useState(false);

  const toggle = (isChecked) => {
    //toggle
    setChecked(isChecked);
  };

  return (
    <div>
      <span>To Do Text</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => toggle(event.target.checked)}
      />
      <span>X minutes ago</span>
      <button>Remove</button>
    </div>
  );
};

export default Task;
