import React from "react";
import Child from "./Child";

function Parent() {
  const person = {
    name: "Ravi",
    age: 21,
    skills: ["HTML", "CSS", "JavaScript", "React"]
  };

  return (
    <div className="parent">
      <h2>Parent Component</h2>
      <Child data={person} />
    </div>
  );
}

export default Parent;
