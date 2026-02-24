import React, { useState } from "react";

function MouseDownUpExample() {
  const [message, setMessage] = useState("Press the button");

  return (
    <div>
      <button
        onMouseDown={() => setMessage("Mouse Button Down")}
        onMouseUp={() => setMessage("Mouse Button Released")}
        style={{ padding: "10px 20px", fontSize: "16px" }}
      >
        Hold Me
      </button>

      <h3>{message}</h3>
    </div>
  );
}

export default MouseDownUpExample;