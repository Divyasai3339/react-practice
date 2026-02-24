import React from "react";

function OverOutExample() {

  function handleOver() {
    console.log("Mouse Over");
  }

  function handleOut() {
    console.log("Mouse Out");
  }

  return (
    <div
      onMouseOver={handleOver}
      onMouseOut={handleOut}
      style={{
        width: "200px",
        height: "120px",
        backgroundColor: "lightblue",
        padding: "10px"
      }}
    >
      Parent
      <p style={{ backgroundColor: "white" }}>Child</p>
    </div>
  );
}

export default OverOutExample;