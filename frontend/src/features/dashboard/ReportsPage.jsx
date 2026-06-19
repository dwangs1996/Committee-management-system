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
      <header className="dashboard-header">
        <div>
          <h1>Reports</h1>
          <p>View summary reports for committees, meetings, actions, and documents.</p>
        </div>

        <button type="button" onClick={onBack}>
          Back to Dashboard
        </button>
      </header>

      {error && <p className="error-message">{error}</p>}

      <h2 className="dashboard-section-title">System Summary Report</h2>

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

      <section className="dashboard-card">
        <h2>Report Notes</h2>
        <p>
          This is the first version of the Reports module. Later, we can add
          printable PDF reports, committee-wise reports, meeting-wise reports,
          and action item status reports.
        </p>
      </section>
    </main>
  );
}

export default ReportsPage;