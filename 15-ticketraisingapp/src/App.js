import React, { useState } from "react";

function ComplaintRegister() {
  const [name, setName] = useState("");
  const [complaint, setComplaint] = useState("");

  const handleSubmit = event => {
    event.preventDefault();
    const reference = "REF" + Math.floor(100000 + Math.random() * 900000);
    alert("Complaint submitted successfully. Reference Number: " + reference);
    setName("");
    setComplaint("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Complaint Register</h2>
      <input placeholder="Employee Name" value={name}
        onChange={e => setName(e.target.value)} required />
      <br /><br />
      <textarea placeholder="Enter complaint" value={complaint}
        onChange={e => setComplaint(e.target.value)} required />
      <br /><br />
      <button type="submit">Submit Complaint</button>
    </form>
  );
}
export default function App() {
  return <div style={{ padding: 30 }}><ComplaintRegister /></div>;
}
