import React, { useState } from "react";

function MouseEnterLeave() {
  const [message, setMessage] = useState("Move mouse here");

  return (
    <div>
      <div
        onMouseEnter={() => setMessage("Mouse Entered")}
        onMouseLeave={() => setMessage("Mouse Left")}
        style={{
          width: "200px",
          height: "120px",
          backgroundColor: "lightgreen",
          textAlign: "center",
          lineHeight: "120px",
          margin: "20px"
        }}
      >
        Hover Me
      </div>

      <h3>{message}</h3>
    </div>
  );
}

export default MouseEnterLeave;