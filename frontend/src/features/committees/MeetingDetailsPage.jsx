import { useEffect, useState } from "react";
import {
  createMeetingAgenda,
  getMeetingAgendas,
} from "./committeesApi";
import AddAgendaForm from "./AddAgendaForm";
import "./CommitteesPage.css";

function MeetingDetailsPage({ meeting, onBack }) {
  const [agendas, setAgendas] = useState([]);
  const [error, setError] = useState("");

  async function loadAgendas() {
    try {
      setError("");
      const data = await getMeetingAgendas(meeting.id);
      setAgendas(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadAgendas();
  }, [meeting.id]);

  async function handleCreateAgenda(agendaData) {
    try {
      setError("");
      await createMeetingAgenda(meeting.id, agendaData);
      await loadAgendas();
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  }

  return (
    <main className="committees-page">
      <div className="committees-header">
        <div>
          <h1>{meeting.title}</h1>
          <p>
            Meeting date: {meeting.meeting_date} | Venue:{" "}
            {meeting.venue || "Not set"}
          </p>
        </div>

        <button type="button" onClick={onBack}>
          Back to Committee
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      <AddAgendaForm onCreateAgenda={handleCreateAgenda} />

      <section className="committees-list">
        <h2>Agenda Items</h2>

        {agendas.length === 0 ? (
          <p>No agenda items added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Title</th>
                <th>Description</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {agendas.map((agenda) => (
                <tr key={agenda.id}>
                  <td>{agenda.agenda_order}</td>
                  <td>{agenda.title}</td>
                  <td>{agenda.description || "-"}</td>
                  <td>{agenda.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}

export default MeetingDetailsPage;