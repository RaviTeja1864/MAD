import User from "./User";
import College from "./College";

function App() {
  
  let name = "Naren";
  let age = 20;
  let email = "narensengodan@gmail.com";

  
  let userObj = {
    name: "Naren",
    age: 20,
    email: "narensengodan@gmail.com",
  };

  
  let colleges = ["IIT", "NIT", "DU"];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 style={{ borderBottom: "2px solid black", display: "inline-block" }}>
        This is my first prop
      </h1>

      {/* Passing multiple props + variables */}
      <User name={name} age={age} email={email} />

      <hr />

      {/* Passing props as object */}
      <User user={userObj} />

      <hr />

      {/* Passing array props */}
      {colleges.map((college, index) => (
        <College key={index} name={college} />
      ))}
    </div>
  );
}

export default App;
