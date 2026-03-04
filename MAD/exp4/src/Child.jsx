import React, { useState } from "react";

function Child({ data }) {
  const [count, setCount] = useState(0);

  return (
    <div className="child">
      <h3>Child Component</h3>

      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Age:</strong> {data.age}</p>

      <p><strong>Skills:</strong></p>
      <ul>
        {data.skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      <p><strong>Button Clicks:</strong> {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}

export default Child;
