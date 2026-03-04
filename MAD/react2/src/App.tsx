import logo from "./assets/download.webp";

function App() {
  function showMessage() {
    alert("Naren - EM001");
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>CPN</h1>

      <img src={logo} 
      alt="JAIN Logo"
       width="500" />

      <ul>
        <li>ISE</li>
        <li>CPN</li>
        <li>6</li>
      </ul>

      <button onClick={showMessage}>Click Me</button>
    </div>
  );
}

export default App;
