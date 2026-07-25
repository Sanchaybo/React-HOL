import React, { Component } from "react";

class Getuser extends Component {
  state = { user: null };

  async componentDidMount() {
    const response = await fetch("https://api.randomuser.me/");
    const data = await response.json();
    this.setState({ user: data.results[0] });
  }

  render() {
    const { user } = this.state;
    if (!user) return <p>Loading...</p>;
    return (
      <div>
        <h2>{user.name.title} {user.name.first}</h2>
        <img src={user.picture.large} alt={user.name.first} />
      </div>
    );
  }
}
export default Getuser;
