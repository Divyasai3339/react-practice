import React, { useState } from "react";

function MouseOverEvent() {
  const [message, setMessage] = useState("Hover over the box");

  function handleMouseOver() {
    setMessage("Mouse is over the box!");
  }

  function handleMouseOut() {
    setMessage("Mouse left the box");
  }

  return (
    <div>
      <div
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
        style={{
          width: "200px",
          height: "100px",
          backgroundColor: "lightblue",
          textAlign: "center",
          lineHeight: "100px",
          cursor: "pointer"
        }}
      >
        Hover Me
      </div>

      <p>{message}</p>
    </div>
  );
}

export default MouseOverEvent;