import { useEffect, useState } from "react";
import { getAllMeetings } from "./committeesApi";
import "./CommitteesPage.css";

function MeetingsPage({ onBack, onSelectMeeting }) {
  const [meetings, setMeetings] = useState([]);
  const [error, setError] = useState("");

  async function loadMeetings() {
    try {
      setError("");
      const data = await getAllMeetings();
      setMeetings(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadMeetings();
  }, []);

  return (
    <main className="committees-page">
      <div className="committees-header">
        <div>
          <h1>All Meetings</h1>
          <p>View meetings across all committees.</p>
        </div>

        <button type="button" onClick={onBack}>
          Back to Dashboard
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      <section className="committees-list">
        <h2>Meetings</h2>

        {meetings.length === 0 ? (
          <p>No meetings found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Committee ID</th>
                <th>Date</th>
                <th>Venue</th>
                <th>Status</th>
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
                  <td>{meeting.committee_id}</td>
                  <td>{meeting.meeting_date}</td>
                  <td>{meeting.venue || "-"}</td>
                  <td>{meeting.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}

export default MeetingsPage;