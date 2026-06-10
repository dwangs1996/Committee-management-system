import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    fetch(`${apiBaseUrl}/api/health`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend health check failed");
        }
        return response.json();
      })
      .then((data) => {
        setHealth(data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  return (
    <main className="app-container">
      <h1>Committee Management System</h1>
      <p>Frontend: React</p>
      <p>Backend: Golang</p>
      <p>Database: PostgreSQL</p>

      <section className="status-card">
        <h2>System Health Check</h2>

        {error && <p className="error">Error: {error}</p>}

        {!health && !error && <p>Checking backend connection...</p>}

        {health && (
          <>
            <p>
              Backend Status: <strong>{health.status}</strong>
            </p>
            <p>
              Database Status: <strong>{health.database}</strong>
            </p>
          </>
        )}
      </section>
    </main>
  );
}

export default App;