import { useEffect, useState } from "react";
import { getUsers } from "../users/usersApi";
import { getCommitteeMembers } from "./committeesApi";
import AddCommitteeMemberForm from "./AddCommitteeMemberForm";
import "./CommitteesPage.css";

function CommitteeDetailsPage({ committee, onBack }) {
  const [members, setMembers] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showAddMemberForm, setShowAddMemberForm] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [membersData, usersData] = await Promise.all([
          getCommitteeMembers(committee.id),
          getUsers(),
        ]);

        setMembers(membersData);
        setUsers(usersData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [committee.id]);

  return (
    <main className="committees-page">
      <header className="committees-header">
        <div>
          <h1>{committee.name}</h1>
          <p>{committee.committee_type || "Committee Details"}</p>
        </div>

        <div className="committees-header-actions">
          <button onClick={() => setShowAddMemberForm(true)}>Add Member</button>
          <button onClick={onBack}>Back to Committees</button>
        </div>
      </header>

      <section className="committees-card">
        <h2>Committee Information</h2>
        <p>
          <strong>Department:</strong> {committee.department || "-"}
        </p>
        <p>
          <strong>Status:</strong> {committee.status}
        </p>
        <p>
          <strong>Description:</strong> {committee.description || "-"}
        </p>
        <p>
          <strong>Purpose:</strong> {committee.purpose || "-"}
        </p>
      </section>

      {showAddMemberForm && (
        <AddCommitteeMemberForm
          committeeId={committee.id}
          users={users}
          onMemberAdded={(newMember) => {
            setMembers((prevMembers) => [...prevMembers, newMember]);
            setShowAddMemberForm(false);
          }}
          onCancel={() => setShowAddMemberForm(false)}
        />
      )}

      <section className="committees-card">
        <h2>Committee Members</h2>

        {loading && <p>Loading members...</p>}

        {error && <p className="committees-error">{error}</p>}

        {!loading && !error && members.length === 0 && (
          <p>No members added to this committee yet.</p>
        )}

        {!loading && !error && members.length > 0 && (
          <table className="committees-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Committee Role</th>
                <th>Status</th>
                <th>Appointment Date</th>
                <th>Expiry Date</th>
              </tr>
            </thead>

            <tbody>
              {members.map((member) => (
                <tr key={member.id}>
                  <td>{member.full_name}</td>
                  <td>{member.email}</td>
                  <td>{member.committee_role}</td>
                  <td>{member.status}</td>
                  <td>
                    {member.appointment_date
                      ? new Date(member.appointment_date).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>
                    {member.expiry_date
                      ? new Date(member.expiry_date).toLocaleDateString()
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

export default CommitteeDetailsPage;