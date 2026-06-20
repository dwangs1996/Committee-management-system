import { useState } from "react";
import { createCommitteeMeeting } from "./committeesApi";

function AddMeetingForm({ committeeId, onMeetingCreated, onCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    meeting_date: "",
    start_time: "",
    end_time: "",
    venue: "",
    status: "Scheduled",
    agenda: "",
    minutes_summary: "",
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const newMeeting = await createCommitteeMeeting(committeeId, formData);
      onMeetingCreated(newMeeting);

      setFormData({
        title: "",
        meeting_date: "",
        start_time: "",
        end_time: "",
        venue: "",
        status: "Scheduled",
        agenda: "",
        minutes_summary: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
  <section className="modern-form-card">
    <div className="modern-form-header">
      <div>
        <p className="form-eyebrow">Meeting Setup</p>
        <h2>Create Meeting</h2>
        <p>
          Schedule a committee meeting with date, time, venue, agenda, and status.
        </p>
      </div>
    </div>

    <form className="modern-form" onSubmit={handleSubmit}>
      <div className="form-grid two-columns">
        <label>
          Meeting Title
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter meeting title"
            required
          />
        </label>

        <label>
          Meeting Date
          <input
            name="meeting_date"
            type="date"
            value={formData.meeting_date}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Start Time
          <input
            name="start_time"
            type="time"
            value={formData.start_time}
            onChange={handleChange}
          />
        </label>

        <label>
          End Time
          <input
            name="end_time"
            type="time"
            value={formData.end_time}
            onChange={handleChange}
          />
        </label>

        <label>
          Venue
          <input
            name="venue"
            value={formData.venue}
            onChange={handleChange}
            placeholder="Meeting venue"
          />
        </label>

        <label>
          Status
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Postponed">Postponed</option>
          </select>
        </label>
      </div>

      <div className="form-grid one-column">
        <label>
          Agenda
          <textarea
            name="agenda"
            value={formData.agenda}
            onChange={handleChange}
            placeholder="Outline the meeting agenda"
          />
        </label>

        <label>
          Minutes Summary
          <textarea
            name="minutes_summary"
            value={formData.minutes_summary}
            onChange={handleChange}
            placeholder="Optional meeting minutes summary"
          />
        </label>
      </div>

      {error && <p className="committees-error">{error}</p>}

      <div className="modern-form-actions">
        <button type="submit" className="primary-action-button" disabled={saving}>
          {saving ? "Saving..." : "Create Meeting"}
        </button>

        <button type="button" className="secondary-action-button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  </section>
);
}

export default AddMeetingForm;