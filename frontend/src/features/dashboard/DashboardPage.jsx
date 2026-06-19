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
      <header className="dashboard-header">
        <div>
          <h1>Committee Management System</h1>
          <p>Welcome, {user.full_name}</p>
        </div>

        <button onClick={onLogout}>Logout</button>
      </header>

      <section className="dashboard-card">
        <h2>Dashboard</h2>
        <p>You are logged in successfully.</p>

        <div className="user-details">
          <p>
            <strong>Name:</strong> {user.full_name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Role:</strong> {user.roles.join(", ")}
          </p>
        </div>
      </section>

      {summaryError && <p className="error-message">{summaryError}</p>}

      <h2 className="dashboard-section-title">Summary</h2>

      <section className="dashboard-grid">
        <div className="summary-card">
          <h3>Total Committees</h3>
          <p>{summary ? summary.total_committees : "..."}</p>
        </div>

        <div className="summary-card">
          <h3>Total Meetings</h3>
          <p>{summary ? summary.total_meetings : "..."}</p>
        </div>

        <div className="summary-card">
          <h3>Open Action Items</h3>
          <p>{summary ? summary.open_action_items : "..."}</p>
        </div>

        <div className="summary-card">
          <h3>Uploaded Documents</h3>
          <p>{summary ? summary.uploaded_documents : "..."}</p>
        </div>
      </section>

      <h2 className="dashboard-section-title">Modules</h2>
      <section className="dashboard-grid">
        <div className="summary-card clickable-card" onClick={onOpenUsers}>
          <h3>Users</h3>
          <p>View system users</p>
        </div>

        <div className="summary-card clickable-card" onClick={onOpenCommittees}>
          <h3>Committees</h3>
          <p>Create and view committees</p>
        </div>

        <div
          className="summary-card clickable-card"
          onClick={() => onNavigate("meetings")}
        >
          <h3>Meetings</h3>
          <p>View all committee meetings</p>
        </div>

        <div
          className="summary-card clickable-card"
          onClick={() => onNavigate("actions")}
        >
          <h3>Actions</h3>
          <p>Track all action items</p>
        </div>

        <div
          className="summary-card clickable-card"
          onClick={() => onNavigate("reports")}
        >
          <h3>Reports</h3>
          <p>View system summary reports</p>
        </div>
      </section>
    </main>
  );
}

export default DashboardPage;
