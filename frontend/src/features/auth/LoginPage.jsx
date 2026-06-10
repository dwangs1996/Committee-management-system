import { useState } from "react";
import { loginUser } from "./authApi";
import "./LoginPage.css";

function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState("admin@cms.local");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [token, setToken] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setUser(null);
    setToken("");

    try {
      const data = await loginUser(email, password);

      localStorage.setItem("cms_token", data.token);
      localStorage.setItem("cms_user", JSON.stringify(data.user));

      setUser(data.user);
      setToken(data.token);

      if (onLoginSuccess) {
        onLoginSuccess(data.user);
    }
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <h1>Committee Management System</h1>
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter email"
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
          />

          <button type="submit">Login</button>
        </form>

        {error && <p className="login-error">{error}</p>}

        {user && (
          <div className="login-success">
            <p>
              Logged in as <strong>{user.full_name}</strong>
            </p>
            <p>Email: {user.email}</p>
            <p>Role: {user.roles.join(", ")}</p>
            <p className="token-preview">
              Token saved in browser localStorage.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default LoginPage;