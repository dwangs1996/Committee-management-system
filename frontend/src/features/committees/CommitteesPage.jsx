import { useEffect, useState } from "react";
import { getCommittees } from "./committeesApi";
import CreateCommitteeForm from "./CreateCommitteeForm";
import "./CommitteesPage.css";

function CommitteesPage({ onBack, onOpenCommittee }) {
  const [committees, setCommittees] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    async function loadCommittees() {
      try {
        const committeesData = await getCommittees();
        setCommittees(committeesData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCommittees();
  }, []);

  return (
    <main className="committees-page">
      <header className="committees-header">
        <div>
          <h1>Committee Management</h1>
          <p>Create, view, and manage committee records.</p>
        </div>

        <div className="committees-header-actions">
          <button onClick={() => setShowCreateForm(true)}>
            Create Committee
          </button>
          <button onClick={onBack}>Back to Dashboard</button>
        </div>
      </header>

      {showCreateForm && (
        <CreateCommitteeForm
          onCommitteeCreated={(newCommittee) => {
            setCommittees((prevCommittees) => [
              newCommittee,
              ...prevCommittees,
            ]);
            setShowCreateForm(false);
          }}
          onCancel={() => setShowCreateForm(false)}
        />
      )}

      <section className="committees-card">
        {loading && <p>Loading committees...</p>}

        {error && <p className="committees-error">{error}</p>}

        {!loading && !error && committees.length === 0 && (
          <p>No committees found. Create your first committee.</p>
        )}

        {!loading && !error && committees.length > 0 && (
          <table className="committees-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Type</th>
                <th>Department</th>
                <th>Status</th>
                <th>Start Date</th>
                <th>End Date</th>
              </tr>
            </thead>

            <tbody>
              {committees.map((committee) => (
                <tr key={committee.id} className="clickable-row" onClick={() => onOpenCommittee(committee)}>
                  <td>{committee.id}</td>
                  <td>{committee.name}</td>
                  <td>{committee.committee_type}</td>
                  <td>{committee.department}</td>
                  <td>{committee.status}</td>
                  <td>
                    {committee.start_date
                      ? new Date(committee.start_date).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>
                    {committee.end_date
                      ? new Date(committee.end_date).toLocaleDateString()
                      : "-"}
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

export default CommitteesPage;