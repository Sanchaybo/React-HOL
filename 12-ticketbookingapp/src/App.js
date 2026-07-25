import React, { Component } from "react";

const flights = [
  { id: 1, from: "Mumbai", to: "London", time: "10:00 AM" },
  { id: 2, from: "Delhi", to: "Paris", time: "2:30 PM" }
];

function GuestPage({ login }) {
  return (
    <div>
      <h2>Guest Page</h2>
      <p>Browse available flights.</p>
      {flights.map(f => <p key={f.id}>{f.from} → {f.to} | {f.time}</p>)}
      <button onClick={login}>Login</button>
    </div>
  );
}

function UserPage({ logout }) {
  return (
    <div>
      <h2>User Page</h2>
      <p>You are logged in and can book tickets.</p>
      <button onClick={() => alert("Ticket booked successfully!")}>Book Ticket</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

class App extends Component {
  state = { isLoggedIn: false };

  render() {
    return (
      <div style={{ textAlign: "center", padding: 30 }}>
        <h1>Ticket Booking App</h1>
        {this.state.isLoggedIn
          ? <UserPage logout={() => this.setState({ isLoggedIn: false })} />
          : <GuestPage login={() => this.setState({ isLoggedIn: true })} />}
      </div>
    );
  }
}
export default App;
