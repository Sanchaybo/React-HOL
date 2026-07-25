import React, { useState, useContext } from "react";
import ThemeContext from "./ThemeContext";

const employees = [
  { id: 1, name: "John Doe", role: "Developer" },
  { id: 2, name: "Jane Smith", role: "Tester" }
];

function EmployeeCard({ employee }) {
  const theme = useContext(ThemeContext);
  return (
    <div style={{ margin: 10 }}>
      <h3>{employee.name}</h3>
      <p>{employee.role}</p>
      <button className={theme}>View</button>
      <button className={theme}>Edit</button>
    </div>
  );
}

function EmployeesList() {
  return <div>{employees.map(e => <EmployeeCard key={e.id} employee={e} />)}</div>;
}

export default function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={theme}>
      <div style={{ padding: 30 }}>
        <h1>Employee Management</h1>
        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          Toggle Theme
        </button>
        <EmployeesList />
      </div>
    </ThemeContext.Provider>
  );
}
