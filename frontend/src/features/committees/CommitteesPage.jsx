import { useEffect, useState } from "react";
import { getCommittees } from "./committeesApi";
import CreateCommitteeForm from "./CreateCommitteeForm";
import "./CommitteesPage.css";

function CommitteesPage({ onBack, onOpenCommittee }) {
  const [committees, setCommittees] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchText, setSearchText] = useState("");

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

  const filteredCommittees = committees.filter((committee) => {
    const matchesStatus =
      statusFilter === "All" || committee.status === statusFilter;

    const searchValue = searchText.toLowerCase();

    const matchesSearch =
      committee.name.toLowerCase().includes(searchValue) ||
      (committee.committee_type || "").toLowerCase().includes(searchValue) ||
      (committee.department || "").toLowerCase().includes(searchValue) ||
      (committee.description || "").toLowerCase().includes(searchValue);

    return matchesStatus && matchesSearch;
  });

  return (
    <main className="committees-page">
      <header className="committees-hero">
        <div>
          <p className="committees-eyebrow">Governance</p>
          <h1>Committee Management</h1>
          <p className="committees-subtitle">
            Create, organize, and monitor committees across departments.
          </p>
        </div>

        <div className="committees-header-actions">
          <button
            type="button"
            className="primary-action-button"
            onClick={() => setShowCreateForm(true)}
          >
            Create Committee
          </button>

          <button
            type="button"
            className="secondary-action-button"
            onClick={onBack}
          >
            Back to Dashboard
          </button>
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
        <div className="committees-table-header">
          <div>
            <h2>Committees</h2>
            <p>
              {filteredCommittees.length} committee
              {filteredCommittees.length === 1 ? "" : "s"} found
            </p>
          </div>
        </div>

        <div className="committees-toolbar">
          <label>
            Filter by Status
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Completed">Completed</option>
              <option value="Archived">Archived</option>
            </select>
          </label>

          <label>
            Search Committees
            <input
              type="text"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search by name, type, department, or description"
            />
          </label>
        </div>

        {loading && <p>Loading committees...</p>}

        {error && <p className="committees-error">{error}</p>}

        {!loading && !error && filteredCommittees.length === 0 && (
          <p>No committees found. Create your first committee.</p>
        )}

        {!loading && !error && filteredCommittees.length > 0 && (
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
              {filteredCommittees.map((committee) => (
                <tr
                  key={committee.id}
                  className="clickable-row"
                  onClick={() => onOpenCommittee(committee)}
                >
                  <td>{committee.id}</td>
                  <td>{committee.name}</td>
                  <td>{committee.committee_type}</td>
                  <td>{committee.department}</td>
                  <td>
                    <span
                      className={`committee-status-badge ${committee.status.toLowerCase()}`}
                    >
                      {committee.status}
                    </span>
                  </td>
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
