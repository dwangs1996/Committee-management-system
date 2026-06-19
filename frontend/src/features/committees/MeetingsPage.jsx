import { useEffect, useState } from "react";
import { getAllMeetings } from "./committeesApi";
import "./CommitteesPage.css";

function MeetingsPage({ onBack, onSelectMeeting }) {
  const [meetings, setMeetings] = useState([]);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchText, setSearchText] = useState("");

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

  const filteredMeetings = meetings.filter((meeting) => {
    const matchesStatus =
      statusFilter === "All" || meeting.status === statusFilter;

    const searchValue = searchText.toLowerCase();

    const matchesSearch =
      meeting.title.toLowerCase().includes(searchValue) ||
      (meeting.venue || "").toLowerCase().includes(searchValue) ||
      (meeting.status || "").toLowerCase().includes(searchValue) ||
      (meeting.agenda || "").toLowerCase().includes(searchValue);

    return matchesStatus && matchesSearch;
  });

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
        <div className="filter-row">
          <label>
            Filter by Status
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Postponed">Postponed</option>
            </select>
          </label>
        </div>

        <div className="filter-row">
          <label>
            Search Meetings
            <input
              type="text"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search by title, venue, status, or agenda"
            />
          </label>
        </div>

        {filteredMeetings.length === 0 ? (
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
              {filteredMeetings.map((meeting) => (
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
