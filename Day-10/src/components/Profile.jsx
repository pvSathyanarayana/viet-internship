function Profile(props) {
  return (
    <div className="profile">
      <h2>{props.name}</h2>
      <p>Role: {props.role}</p>
      <p>Location: {props.location}</p>
    </div>
  );
}

export default Profile;