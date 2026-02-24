import React, { useState } from "react";

function FormSubmitExample() {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stops page refresh
    alert("Submitted Email: " + email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default FormSubmitExample;