import { useEffect, useState } from "react";
import {
  createMeetingActionItem,
  getMeetingActionItems,
  createMeetingAgenda,
  createMeetingDecision,
  getMeetingAgendas,
  getMeetingDecisions,
  createMeetingDocument,
  getMeetingDocuments,
  updateMeeting,
} from "./committeesApi";
import AddAgendaForm from "./AddAgendaForm";
import AddDecisionForm from "./AddDecisionForm";
import AddActionItemForm from "./AddActionItemForm";
import AddDocumentForm from "./AddDocumentForm";
import EditMeetingForm from "./EditMeetingForm";
import { getUsers } from "../users/usersApi";
import "./CommitteesPage.css";

function MeetingDetailsPage({ meeting, onBack }) {
  const [agendas, setAgendas] = useState([]);
  const [decisions, setDecisions] = useState([]);
  const [actionItems, setActionItems] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [showReport, setShowReport] = useState(false);

  const [showEditMeetingForm, setShowEditMeetingForm] = useState(false);
  const [showAgendaForm, setShowAgendaForm] = useState(false);
  const [showDecisionForm, setShowDecisionForm] = useState(false);
  const [showActionItemForm, setShowActionItemForm] = useState(false);
  const [showDocumentForm, setShowDocumentForm] = useState(false);

  async function loadAgendas() {
    try {
      setError("");
      const data = await getMeetingAgendas(meeting.id);
      setAgendas(data || []);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadDecisions() {
    try {
      setError("");
      const data = await getMeetingDecisions(meeting.id);
      setDecisions(data || []);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadActionItems() {
    try {
      setError("");
      const data = await getMeetingActionItems(meeting.id);
      setActionItems(data || []);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadDocuments() {
    try {
      setError("");
      const data = await getMeetingDocuments(meeting.id);
      setDocuments(data || []);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadUsers() {
    try {
      setError("");
      const data = await getUsers();
      setUsers(data || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadAgendas();
    loadDecisions();
    loadActionItems();
    loadDocuments();
    loadUsers();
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

  async function handleCreateDecision(decisionData) {
    try {
      setError("");
      await createMeetingDecision(meeting.id, decisionData);
      await loadDecisions();
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  }

  async function handleCreateActionItem(actionItemData) {
    try {
      setError("");
      await createMeetingActionItem(meeting.id, actionItemData);
      await loadActionItems();
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  }

  async function handleCreateDocument(documentData) {
    try {
      setError("");
      await createMeetingDocument(meeting.id, documentData);
      await loadDocuments();
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  }

  async function handleUpdateMeeting(meetingData) {
    try {
      setError("");
      const updatedMeeting = await updateMeeting(
        meeting.committee_id,
        meeting.id,
        meetingData,
      );

      alert("Meeting updated successfully");

      Object.assign(meeting, updatedMeeting);
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  }

  return (
    <main className="committees-page">
      <header className="meeting-details-hero">
        <div>
          <p className="committees-eyebrow">Meeting Details</p>
          <h1>{meeting.title}</h1>
          <p className="committees-subtitle">
            Meeting date: {meeting.meeting_date} · Venue:{" "}
            {meeting.venue || "Not set"}
          </p>
        </div>

        <button
          type="button"
          className="secondary-action-button"
          onClick={onBack}
        >
          Back to Committee
        </button>
      </header>

      {error && <p className="error-message">{error}</p>}

      <div className="meeting-actions-toolbar">
        <button
          type="button"
          onClick={() => setShowEditMeetingForm(!showEditMeetingForm)}
        >
          {showEditMeetingForm ? "Hide Edit Meeting" : "Edit Meeting"}
        </button>

        <button
          type="button"
          onClick={() => setShowAgendaForm(!showAgendaForm)}
        >
          {showAgendaForm ? "Hide Agenda Form" : "Add Agenda"}
        </button>

        <button
          type="button"
          onClick={() => setShowDecisionForm(!showDecisionForm)}
        >
          {showDecisionForm ? "Hide Decision Form" : "Add Decision"}
        </button>

        <button
          type="button"
          onClick={() => setShowActionItemForm(!showActionItemForm)}
        >
          {showActionItemForm ? "Hide Action Item Form" : "Add Action Item"}
        </button>

        <button
          type="button"
          onClick={() => setShowDocumentForm(!showDocumentForm)}
        >
          {showDocumentForm ? "Hide Document Form" : "Upload Document"}
        </button>

        <button onClick={() => setShowReport(!showReport)}>
          {showReport ? "Hide Report" : "Show Report"}
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          disabled={!showReport}
        >
          Print Report
        </button>
      </div>

      {showEditMeetingForm && (
        <EditMeetingForm
          meeting={meeting}
          onUpdateMeeting={handleUpdateMeeting}
        />
      )}

      {showAgendaForm && <AddAgendaForm onCreateAgenda={handleCreateAgenda} />}

      {showDecisionForm && (
        <AddDecisionForm
          users={users}
          onCreateDecision={handleCreateDecision}
        />
      )}

      {showActionItemForm && (
        <AddActionItemForm
          users={users}
          onCreateActionItem={handleCreateActionItem}
        />
      )}

      {showDocumentForm && (
        <AddDocumentForm onCreateDocument={handleCreateDocument} />
      )}

      {showReport && (
        <section className="meeting-report-card">
          <div className="meeting-report-header">
            <div>
              <p className="form-eyebrow">Printable Report</p>
              <h2>Meeting Report</h2>
              <p>
                A structured summary of meeting information, agenda items,
                decisions, action items, and supporting documents.
              </p>
            </div>

            <div className="meeting-report-status">
              <span
                className={`committee-status-badge ${meeting.status.toLowerCase()}`}
              >
                {meeting.status}
              </span>
            </div>
          </div>

          <div className="report-block report-info-block">
            <h3>Meeting Information</h3>

            <div className="report-info-grid">
              <div>
                <span>Title</span>
                <strong>{meeting.title}</strong>
              </div>

              <div>
                <span>Date</span>
                <strong>{meeting.meeting_date}</strong>
              </div>

              <div>
                <span>Venue</span>
                <strong>{meeting.venue || "Not specified"}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{meeting.status}</strong>
              </div>
            </div>
          </div>

          <div className="report-block report-section-block">
            <h3>01. Agenda Items</h3>
            {agendas.length === 0 ? (
              <p>No agenda items recorded.</p>
            ) : (
              <ul>
                {agendas.map((agenda) => (
                  <li key={agenda.id}>
                    <strong>{agenda.title}</strong>
                    {agenda.description ? ` - ${agenda.description}` : ""}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="report-block report-section-block">
            <h3>02. Decisions</h3>
            {decisions.length === 0 ? (
              <p>No decisions recorded.</p>
            ) : (
              <ul>
                {decisions.map((decision) => (
                  <li key={decision.id}>
                    <strong>{decision.decision_text}</strong>
                    {decision.responsible_user_name
                      ? ` - Responsible: ${decision.responsible_user_name}`
                      : ""}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="report-block report-section-block">
            <h3>03. Action Items</h3>
            {actionItems.length === 0 ? (
              <p>No action items recorded.</p>
            ) : (
              <ul>
                {actionItems.map((item) => (
                  <li key={item.id}>
                    <strong>{item.description}</strong>
                    {item.assigned_user_name
                      ? ` - Assigned to: ${item.assigned_user_name}`
                      : ""}
                    {item.status ? ` - Status: ${item.status}` : ""}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="report-block report-section-block">
            <h3>04. Uploaded Documents</h3>
            {documents.length === 0 ? (
              <p>No documents uploaded.</p>
            ) : (
              <ul>
                {documents.map((document) => (
                  <li key={document.id}>{document.file_name}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <section className="committees-list meeting-section-card">
        <div className="committees-table-header">
          <div>
            <h2>Agenda Items</h2>
            <p>
              {agendas.length} agenda item{agendas.length === 1 ? "" : "s"}{" "}
              recorded
            </p>
          </div>
        </div>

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
                  <td>
                    <span
                      className={`committee-status-badge ${agenda.status.toLowerCase()}`}
                    >
                      {agenda.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="committees-list meeting-section-card">
        <div className="committees-table-header">
          <div>
            <h2>Decisions / Resolutions</h2>
            <p>
              {decisions.length} decision{decisions.length === 1 ? "" : "s"}{" "}
              recorded
            </p>
          </div>
        </div>

        {decisions.length === 0 ? (
          <p>No decisions added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Responsible Person</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {decisions.map((decision) => (
                <tr key={decision.id}>
                  <td>{decision.title}</td>
                  <td>{decision.description || "-"}</td>
                  <td>{decision.responsible_user_name || "-"}</td>
                  <td>
                    {decision.due_date
                      ? decision.due_date.substring(0, 10)
                      : "-"}
                  </td>
                  <td>
                    <span
                      className={`committee-status-badge ${decision.status.toLowerCase()}`}
                    >
                      {decision.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="committees-list meeting-section-card">
        <div className="committees-table-header">
          <div>
            <h2>Action Items</h2>
            <p>
              {actionItems.length} action item
              {actionItems.length === 1 ? "" : "s"} tracked
            </p>
          </div>
        </div>

        {actionItems.length === 0 ? (
          <p>No action items added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Decision ID</th>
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
                  <td>{item.description || "-"}</td>
                  <td>{item.decision_id || "-"}</td>
                  <td>{item.assigned_user_id || "-"}</td>
                  <td>
                    {item.due_date ? item.due_date.substring(0, 10) : "-"}
                  </td>
                  <td>{item.priority}</td>
                  <td>
                    <span
                      className={`committee-status-badge ${item.status.toLowerCase()}`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="committees-list meeting-section-card">
        <div className="committees-table-header">
          <div>
            <h2>Meeting Documents</h2>
            <p>
              {documents.length} document{documents.length === 1 ? "" : "s"}{" "}
              uploaded
            </p>
          </div>
        </div>

        {documents.length === 0 ? (
          <p>No document records added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>File Name</th>
                <th>File</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              {documents.map((document) => (
                <tr key={document.id}>
                  <td>{document.title}</td>
                  <td>{document.document_type}</td>
                  <td>{document.file_name || "-"}</td>
                  <td>
                    {document.file_path ? (
                      <a
                        href={`http://localhost:8080/${document.file_path}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open File
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>{document.description || "-"}</td>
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
