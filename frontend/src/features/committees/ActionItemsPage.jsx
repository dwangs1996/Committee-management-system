import { useEffect, useState } from "react";
import { getAllActionItems } from "./committeesApi";
import "./CommitteesPage.css";

function ActionItemsPage({ onBack }) {
  const [actionItems, setActionItems] = useState([]);
  const [error, setError] = useState("");

  async function loadActionItems() {
    try {
      setError("");
      const data = await getAllActionItems();
      setActionItems(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadActionItems();
  }, []);

  return (
    <main className="committees-page">
      <div className="committees-header">
        <div>
          <h1>All Action Items</h1>
          <p>Track pending and completed tasks across all meetings.</p>
        </div>

        <button type="button" onClick={onBack}>
          Back to Dashboard
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      <section className="committees-list">
        <h2>Action Items</h2>

        {actionItems.length === 0 ? (
          <p>No action items found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Meeting ID</th>
                <th>Description</th>
                <th>Assigned User ID</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {actionItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.meeting_id}</td>
                  <td>{item.description || "-"}</td>
                  <td>{item.assigned_user_id || "-"}</td>
                  <td>{item.due_date ? item.due_date.substring(0, 10) : "-"}</td>
                  <td>{item.priority}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}

export default ActionItemsPage;