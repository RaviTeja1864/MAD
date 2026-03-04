function User(props) {
  
  if (props.user) {
    return (
      <div>
        <h2 style={{ color: "green" }}>{props.user.name}</h2>
        <h2>{props.user.age}</h2>
        <h2>{props.user.email}</h2>
      </div>
    );
  }

 
  return (
    <div>
      <h2 style={{ color: "green" }}>{props.name}</h2>
      <h2>{props.age}</h2>
      <h2>{props.email}</h2>
    </div>
  );
}

export default User;
