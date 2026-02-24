import React, { useState } from "react";

function KeyboardExample() {
  const [message, setMessage] = useState("Press a key");

  return (
    <div>
      <input
        type="text"
        onKeyDown={(e) => setMessage("Key Down: " + e.key)}
        onKeyUp={(e) => setMessage("Key Up: " + e.key)}
        onKeyPress={(e) => setMessage("Key Press: " + e.key)}
        style={{ padding: "10px", fontSize: "16px" }}
      />

      <h3>{message}</h3>
    </div>
  );
}

export default KeyboardExample;