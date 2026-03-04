type Props = {
  name: string;
  age: string;
  email: string;
};

function Profile(props: Props) {
  return (
    <div style={{textAlign:"center", marginTop:"120px"}}>

      <h1 style={{borderBottom:"3px solid #333", display:"inline-block", paddingBottom:"8px"}}>
  This is my first prop
</h1>

      <h2 style={{color:"green"}}>{props.name}</h2>
      <h2>{props.age}</h2>
      <h2>{props.email}</h2>
    </div>
  );
}

export default Profile;