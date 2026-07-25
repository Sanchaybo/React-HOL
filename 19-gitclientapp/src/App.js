import React, { useState } from "react";
import GitClient from "./GitClient";

export default function App() {
  const [username, setUsername] = useState("techiesyed");
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    setLoading(true);
    try {
      const data = await new GitClient().getRepositories(username);
      setRepositories(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>GitHub Repository Client</h1>
      <input value={username} onChange={e => setUsername(e.target.value)} />
      <button onClick={search}>Get Repositories</button>
      {loading ? <p>Loading...</p> : <ul>{repositories.map(r => <li key={r}>{r}</li>)}</ul>}
    </div>
  );
}
