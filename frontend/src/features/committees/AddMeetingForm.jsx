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
    <section className="add-meeting-form">
      <h2>Create Meeting</h2>

      <form onSubmit={handleSubmit}>
        <label>Meeting Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Meeting Date</label>
        <input
          name="meeting_date"
          type="date"
          value={formData.meeting_date}
          onChange={handleChange}
          required
        />

        <label>Start Time</label>
        <input
          name="start_time"
          type="time"
          value={formData.start_time}
          onChange={handleChange}
        />

        <label>End Time</label>
        <input
          name="end_time"
          type="time"
          value={formData.end_time}
          onChange={handleChange}
        />

        <label>Venue</label>
        <input name="venue" value={formData.venue} onChange={handleChange} />

        <label>Status</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <label>Agenda</label>
        <textarea
          name="agenda"
          value={formData.agenda}
          onChange={handleChange}
        />

        <label>Minutes Summary</label>
        <textarea
          name="minutes_summary"
          value={formData.minutes_summary}
          onChange={handleChange}
        />

        {error && <p className="committees-error">{error}</p>}

        <div className="form-actions">
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Create Meeting"}
          </button>

          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddMeetingForm;