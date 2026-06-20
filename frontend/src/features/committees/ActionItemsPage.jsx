import { useEffect, useState } from "react";
import { getAllActionItems, updateActionItemStatus } from "./committeesApi";
import "./CommitteesPage.css";

function ActionItemsPage({ onBack }) {
  const [actionItems, setActionItems] = useState([]);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  async function loadActionItems() {
    try {
      setError("");
      const data = await getAllActionItems();
      setActionItems(data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusChange(item, newStatus) {
    try {
      setError("");
      await updateActionItemStatus(item.meeting_id, item.id, newStatus);
      await loadActionItems();
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  }

  useEffect(() => {
    loadActionItems();
  }, []);

  const filteredActionItems =
    statusFilter === "All"
      ? actionItems
      : actionItems.filter((item) => item.status === statusFilter);

  return (
    <main className="committees-page">
      <header className="actions-hero">
        <div>
          <p className="committees-eyebrow">Action Tracking</p>
          <h1>All Action Items</h1>
          <p className="committees-subtitle">
            Track assigned tasks, deadlines, priorities, and completion status
            across all meetings.
          </p>
        </div>

        <button
          type="button"
          className="secondary-action-button"
          onClick={onBack}
        >
          Back to Dashboard
        </button>
      </header>

      {error && <p className="error-message">{error}</p>}

      <section className="committees-list meeting-section-card">
        <div className="committees-table-header">
          <div>
            <h2>Action Items</h2>
            <p>
              {filteredActionItems.length} action item
              {filteredActionItems.length === 1 ? "" : "s"} found
            </p>
          </div>
        </div>
        <div className="actions-toolbar">
          <label>
            Filter by Status
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Deferred">Deferred</option>
            </select>
          </label>
        </div>

        {filteredActionItems.length === 0 ? (
          <p>No action items found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Meeting ID</th>
                <th>Description</th>
                <th>Assigned To</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredActionItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.meeting_id}</td>
                  <td>{item.description || "-"}</td>
                  <td>{item.assigned_user_name || "-"}</td>
                  <td>
                    {item.due_date ? item.due_date.substring(0, 10) : "-"}
                  </td>
                  <td>
                    <span
                      className={`committee-status-badge ${item.priority.toLowerCase()}`}
                    >
                      {item.priority}
                    </span>
                  </td>
                  <td>
                    <select
                      className={`status-select ${item.status.toLowerCase().replace(" ", "-")}`}
                      value={item.status}
                      onChange={(event) =>
                        handleStatusChange(item, event.target.value)
                      }
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                      <option value="Deferred">Deferred</option>
                    </select>
                  </td>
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
