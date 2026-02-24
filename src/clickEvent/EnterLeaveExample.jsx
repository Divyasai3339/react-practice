import React from "react";

function EnterLeaveExample() {

  function handleEnter() {
    console.log("Mouse Enter");
  }

  function handleLeave() {
    console.log("Mouse Leave");
  }

  return (
    <div
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        width: "200px",
        height: "120px",
        backgroundColor: "lightgreen",
        padding: "10px"
      }}
    >
      Parent
      <p style={{ backgroundColor: "white" }}>Child</p>
    </div>
  );
}

export default EnterLeaveExample;