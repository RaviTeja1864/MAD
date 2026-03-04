import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1 style={{ color: "red" }}>This is a state concept example</h1>

      <p>Click the button to increase count</p>

      <p>The count is {count}</p>

      <button onClick={() => setCount(count + 1)}>
        clickme
      </button>
    </div>
  );
}

export default App;
