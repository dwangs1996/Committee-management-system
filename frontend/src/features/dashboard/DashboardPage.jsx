import { useEffect, useState } from "react";
import { getDashboardSummary } from "./dashboardApi";
import "./DashboardPage.css";

function DashboardPage({
  user,
  onLogout,
  onOpenUsers,
  onOpenCommittees,
  onNavigate,
}) {
  const [summary, setSummary] = useState(null);
  const [summaryError, setSummaryError] = useState("");

  useEffect(() => {
    async function loadSummary() {
      try {
        setSummaryError("");
        const data = await getDashboardSummary();
        setSummary(data);
      } catch (err) {
        setSummaryError(err.message);
      }
    }

    loadSummary();
  }, []);

  return (
    <main className="dashboard-page">
      {/* <header className="dashboard-header">
        <div>
          <h1>Committee Management System</h1>
          <p>Welcome, {user.full_name}</p>
        </div>

        <button onClick={onLogout}>Logout</button>
      </header> */}

      <header className="dashboard-hero">
        <div className="dashboard-hero-content">
          <p className="dashboard-eyebrow"></p>
          <h1>Committee Management System</h1>
          <p className="dashboard-subtitle">Welcome back, {user.full_name}.</p>
        </div>

        <div className="dashboard-hero-actions">
          {/* <div className="dashboard-user-pill">
            <span>{user.roles.join(", ")}</span>
          </div> */}

          <button type="button" className="logout-button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <section className="dashboard-card dashboard-profile-card">
        <div>
          <p className="dashboard-eyebrow">Active Session</p><br></br>
          {/* <h2>Dashboard Overview</h2> */}
          <p>
            You are logged in and can access the modules assigned to your role.
          </p>
        </div>

        <div className="dashboard-profile-details">
          <div>
            <span>Name: </span>
            <strong>{user.full_name}</strong>
          </div>

          <div>
            <span>Email: </span>
            <strong>{user.email}</strong>
          </div>

          <div>
            <span>Role: </span>
            <strong>{user.roles.join(", ")}</strong>
          </div>
        </div>
      </section>
      {summaryError && <p className="error-message">{summaryError}</p>}

      <h2 className="dashboard-section-title">Summary</h2>

      <section className="dashboard-grid summary-grid">
        <div className="summary-card metric-card">
          <div className="metric-icon">🏛️</div>
          <div>
            <h3>Total Committees</h3>
            <p>{summary ? summary.total_committees : "..."}</p>
          </div>
        </div>

        <div className="summary-card metric-card">
          <div className="metric-icon">📅</div>
          <div>
            <h3>Total Meetings</h3>
            <p>{summary ? summary.total_meetings : "..."}</p>
          </div>
        </div>

        <div className="summary-card metric-card">
          <div className="metric-icon">✅</div>
          <div>
            <h3>Open Action Items</h3>
            <p>{summary ? summary.open_action_items : "..."}</p>
          </div>
        </div>

        <div className="summary-card metric-card">
          <div className="metric-icon">📎</div>
          <div>
            <h3>Uploaded Documents</h3>
            <p>{summary ? summary.uploaded_documents : "..."}</p>
          </div>
        </div>
      </section>

      <h2 className="dashboard-section-title">Modules</h2>

      <section className="dashboard-grid modules-grid">
        <div
          className="summary-card clickable-card module-card"
          onClick={onOpenUsers}
        >
          <div className="module-icon">👥</div>
          <div>
            <h3>Users</h3>
            <p>Manage system users, roles, and account status.</p>
          </div>
          <span className="module-arrow">→</span>
        </div>

        <div
          className="summary-card clickable-card module-card"
          onClick={onOpenCommittees}
        >
          <div className="module-icon">🏛️</div>
          <div>
            <h3>Committees</h3>
            <p>Create, update, and monitor university committees.</p>
          </div>
          <span className="module-arrow">→</span>
        </div>

        <div
          className="summary-card clickable-card module-card"
          onClick={() => onNavigate("meetings")}
        >
          <div className="module-icon">📅</div>
          <div>
            <h3>Meetings</h3>
            <p>Track meeting schedules, agendas, decisions, and records.</p>
          </div>
          <span className="module-arrow">→</span>
        </div>

        <div
          className="summary-card clickable-card module-card"
          onClick={() => onNavigate("actions")}
        >
          <div className="module-icon">✅</div>
          <div>
            <h3>Actions</h3>
            <p>
              Follow up on assigned tasks, deadlines, and completion status.
            </p>
          </div>
          <span className="module-arrow">→</span>
        </div>

        <div
          className="summary-card clickable-card module-card"
          onClick={() => onNavigate("reports")}
        >
          <div className="module-icon">📊</div>
          <div>
            <h3>Reports</h3>
            <p>View summaries and generate committee meeting reports.</p>
          </div>
          <span className="module-arrow">→</span>
        </div>
      </section>
    </main>
  );
}

export default DashboardPage;
