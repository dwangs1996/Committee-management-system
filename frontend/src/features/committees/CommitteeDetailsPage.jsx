import { useEffect, useState } from "react";
import { getUsers } from "../users/usersApi";
import {
  getCommitteeMembers,
  getCommitteeMeetings,
  updateCommittee,
} from "./committeesApi";
import AddCommitteeMemberForm from "./AddCommitteeMemberForm";
import AddMeetingForm from "./AddMeetingForm";
import EditCommitteeForm from "./EditCommitteeForm";
import "./CommitteesPage.css";

function CommitteeDetailsPage({ committee, onBack, onSelectMeeting }) {
  const [members, setMembers] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showAddMemberForm, setShowAddMemberForm] = useState(false);
  const [meetings, setMeetings] = useState([]);
  const [showAddMeetingForm, setShowAddMeetingForm] = useState(false);
  const [showEditCommitteeForm, setShowEditCommitteeForm] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [membersData, usersData, meetingsData] = await Promise.all([
          getCommitteeMembers(committee.id),
          getUsers(),
          getCommitteeMeetings(committee.id),
        ]);

        setMembers(membersData);
        setUsers(usersData);
        setMeetings(meetingsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [committee.id]);

  async function handleUpdateCommittee(committeeData) {
    try {
      setError("");
      const updatedCommittee = await updateCommittee(
        committee.id,
        committeeData,
      );

      alert("Committee updated successfully");

      Object.assign(committee, updatedCommittee);
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  }

  return (
    <main className="committees-page">
      <header className="committees-header">
        <div>
          <h1>{committee.name}</h1>
          <p>{committee.committee_type || "Committee Details"}</p>
        </div>

        <div className="committees-header-actions">
          <button
            onClick={() => setShowEditCommitteeForm(!showEditCommitteeForm)}
          >
            {showEditCommitteeForm ? "Hide Edit Committee" : "Edit Committee"}
          </button>

          <button onClick={() => setShowAddMeetingForm(!showAddMeetingForm)}>
            {showAddMeetingForm ? "Hide Meeting Form" : "Create Meeting"}
          </button>

          <button onClick={() => setShowAddMemberForm(!showAddMemberForm)}>
            {showAddMemberForm ? "Hide Member Form" : "Add Member"}
          </button>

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

      {showEditCommitteeForm && (
        <EditCommitteeForm
          committee={committee}
          onUpdateCommittee={handleUpdateCommittee}
        />
      )}

      {showAddMeetingForm && (
        <AddMeetingForm
          committeeId={committee.id}
          onMeetingCreated={(newMeeting) => {
            setMeetings((prevMeetings) => [newMeeting, ...prevMeetings]);
            setShowAddMeetingForm(false);
          }}
          onCancel={() => setShowAddMeetingForm(false)}
        />
      )}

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
        <h2>Meetings</h2>

        {loading && <p>Loading meetings...</p>}

        {error && <p className="committees-error">{error}</p>}

        {!loading && !error && meetings.length === 0 && (
          <p>No meetings scheduled for this committee yet.</p>
        )}

        {!loading && !error && meetings.length > 0 && (
          <table className="committees-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Date</th>
                <th>Time</th>
                <th>Venue</th>
                <th>Status</th>
                <th>Agenda</th>
              </tr>
            </thead>

            <tbody>
              {meetings.map((meeting) => (
                <tr
                  key={meeting.id}
                  className="clickable-row"
                  onClick={() => onSelectMeeting(meeting)}
                >
                  <td>{meeting.title}</td>
                  <td>
                    {meeting.meeting_date
                      ? new Date(meeting.meeting_date).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>
                    {meeting.start_time || "-"}
                    {meeting.end_time ? ` - ${meeting.end_time}` : ""}
                  </td>
                  <td>{meeting.venue || "-"}</td>
                  <td>{meeting.status}</td>
                  <td>{meeting.agenda || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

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
