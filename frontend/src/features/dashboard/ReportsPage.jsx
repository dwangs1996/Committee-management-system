import { useEffect, useState } from "react";
import { getDashboardSummary } from "./dashboardApi";
import "./DashboardPage.css";

function ReportsPage({ onBack }) {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSummary() {
      try {
        setError("");
        const data = await getDashboardSummary();
        setSummary(data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadSummary();
  }, []);

  return (
    <main className="dashboard-page">
      <header className="reports-hero">
  <div>
    <p className="dashboard-eyebrow">Reports</p>
    <h1>Reports</h1>
    <p className="dashboard-subtitle">
      View summary reports for committees, meetings, action items, and uploaded documents.
    </p>
  </div>

  <button type="button" className="secondary-action-button" onClick={onBack}>
    Back to Dashboard
  </button>
</header>

      {error && <p className="error-message">{error}</p>}

      <h2 className="dashboard-section-title">System Summary Report</h2>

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

      <section className="dashboard-card report-notes-card">
  <div>
    <p className="dashboard-eyebrow">Reporting Roadmap</p>
    <h2>Report Notes</h2>
    <p>
      This is the first version of the Reports module. Future enhancements can
      include printable PDF reports, committee-wise reports, meeting-wise
      reports, and action item status reports.
    </p>
  </div>

  <div className="report-note-list">
    <span>Printable reports</span>
    <span>Committee-wise summaries</span>
    <span>Meeting-wise reports</span>
    <span>Action item status reports</span>
  </div>
</section>
    </main>
  );
}

export default ReportsPage;