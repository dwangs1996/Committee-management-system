import { useState } from "react";
import { loginUser } from "./authApi";
import "./LoginPage.css";

function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState("sangaywangdi.ovc@rub.edu.bt");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
    <section className="login-shell">
      <div className="login-brand-panel">
        {/* <div className="login-logo-mark">CMS</div> */}

        <div>
          <p className="login-eyebrow">Committee Portal</p>
          <h1>Committee Management System</h1><br></br>
          <p className="login-brand-text">
            A secure platform for managing committees, meetings, decisions,
            action items, documents, and reports.
          </p>
        </div>

        <div className="login-feature-list">
          <span>Committee records</span>
          <span>Meeting reports</span>
          <span>Action tracking</span>
        </div>
      </div>

      <section className="login-card">
        <div className="login-card-header">
          {/* <div className="login-small-logo">CMS</div> */}
          <div>
            <h2>Welcome back</h2>
            <p>Sign in to continue to your dashboard.</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter email"
            />
          </label>

          <label>
  Password
  <div className="password-field">
    <input
      type={showPassword ? "text" : "password"}
      value={password}
      onChange={(event) => setPassword(event.target.value)}
      placeholder="Enter password"
    />

    <button
      type="button"
      className="password-toggle"
      onClick={() => setShowPassword(!showPassword)}
    >
      {showPassword ? "Hide" : "Show"}
    </button>
  </div>
</label>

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
    </section>
  </main>
);
}

export default LoginPage;