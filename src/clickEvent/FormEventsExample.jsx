import React, { useState } from "react";

function FormEventsExample() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("Waiting...");

  function handleSubmit(e) {
    e.preventDefault();
    setMessage("Form Submitted: " + name);
  }

  function handleReset() {
    setName("");
    setMessage("Form Reset");
  }

  return (
    <div>
      <form onSubmit={handleSubmit} onReset={handleReset}>
        <input
          type="text"
          value={name}
          onFocus={() => setMessage("Input Focused")}
          onBlur={() => setMessage("Input Blurred")}
          onChange={(e) => setName(e.target.value)}
          onInput={(e) => console.log("Input Event:", e.target.value)}
          placeholder="Enter your name"
          style={{ padding: "8px", marginRight: "10px" }}
        />

        <button type="submit">Submit</button>
        <button type="reset" style={{ marginLeft: "10px" }}>
          Reset
        </button>
      </form>

      <h3>{message}</h3>
    </div>
  );
}

export default FormEventsExample;