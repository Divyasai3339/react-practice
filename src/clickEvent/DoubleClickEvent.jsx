import React, { useState } from "react";

function DoubleClickExample() {
  const [message, setMessage] = useState("Not clicked");

  function handleDoubleClick() {
    setMessage("Double clicked!");
  }

  return (
    <div>
      <button onDoubleClick={handleDoubleClick}>
        Double Click Me
      </button>
      <p>{message}</p>
    </div>
  );
}

export default DoubleClickExample;