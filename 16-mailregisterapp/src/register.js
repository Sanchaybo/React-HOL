import React, { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    const next = {};
    if (form.name.length < 5) next.name = "Name must have at least 5 characters";
    if (!form.email.includes("@") || !form.email.includes(".")) next.email = "Invalid email";
    if (form.password.length < 8) next.password = "Password must have at least 8 characters";
    setErrors(next);
    if (Object.keys(next).length === 0) alert("Registration successful!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registration</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <p>{errors.name}</p>
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <p>{errors.email}</p>
      <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
      <p>{errors.password}</p>
      <button type="submit">Register</button>
    </form>
  );
}
