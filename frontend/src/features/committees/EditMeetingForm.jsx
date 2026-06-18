import { useState } from "react";

function formatDateForInput(dateValue) {
  if (!dateValue) {
    return "";
  }

  return dateValue.substring(0, 10);
}

function EditMeetingForm({ meeting, onUpdateMeeting }) {
  const [formData, setFormData] = useState({
    title: meeting.title || "",
    meeting_date: formatDateForInput(meeting.meeting_date),
    start_time: meeting.start_time || "",
    end_time: meeting.end_time || "",
    venue: meeting.venue || "",
    status: meeting.status || "Scheduled",
    agenda: meeting.agenda || "",
    minutes_summary: meeting.minutes_summary || "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.title.trim()) {
      alert("Meeting title is required");
      return;
    }

    if (!formData.meeting_date) {
      alert("Meeting date is required");
      return;
    }

    setIsSubmitting(true);

    try {
      await onUpdateMeeting(formData);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="committee-form" onSubmit={handleSubmit}>
      <h3>Edit Meeting</h3>

      <label>
        Title
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
      </label>

      <label>
        Meeting Date
        <input
          type="date"
          name="meeting_date"
          value={formData.meeting_date}
          onChange={handleChange}
        />
      </label>

      <label>
        Start Time
        <input
          type="time"
          name="start_time"
          value={formData.start_time}
          onChange={handleChange}
        />
      </label>

      <label>
        End Time
        <input
          type="time"
          name="end_time"
          value={formData.end_time}
          onChange={handleChange}
        />
      </label>

      <label>
        Venue
        <input
          type="text"
          name="venue"
          value={formData.venue}
          onChange={handleChange}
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

      <label>
        Agenda
        <textarea
          name="agenda"
          value={formData.agenda}
          onChange={handleChange}
        />
      </label>

      <label>
        Minutes Summary
        <textarea
          name="minutes_summary"
          value={formData.minutes_summary}
          onChange={handleChange}
        />
      </label>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Save Meeting Changes"}
      </button>
    </form>
  );
}

export default EditMeetingForm;