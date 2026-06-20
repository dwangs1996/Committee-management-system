import { useState } from "react";

function AddAgendaForm({ onCreateAgenda }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    agenda_order: 1,
    status: "Pending",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: name === "agenda_order" ? Number(value) : value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.title.trim()) {
      alert("Agenda title is required");
      return;
    }

    setIsSubmitting(true);

    try {
      await onCreateAgenda(formData);

      setFormData({
        title: "",
        description: "",
        agenda_order: 1,
        status: "Pending",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="modern-form-card">
      <div className="modern-form-header">
        <div>
          <p className="form-eyebrow">Meeting Agenda</p>
          <h2>Add Agenda Item</h2>
          <p>
            Add a discussion item with order, description, and current status.
          </p>
        </div>
      </div>

      <form className="modern-form" onSubmit={handleSubmit}>
        <div className="form-grid two-columns">
          <label>
            Title
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Example: Review previous meeting decisions"
            />
          </label>

          <label>
            Order
            <input
              type="number"
              name="agenda_order"
              min="1"
              value={formData.agenda_order}
              onChange={handleChange}
            />
          </label>

          <label>
            Status
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="Discussed">Discussed</option>
              <option value="Deferred">Deferred</option>
              <option value="Closed">Closed</option>
            </select>
          </label>
        </div>

        <div className="form-grid one-column">
          <label>
            Description
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description of this agenda item"
            />
          </label>
        </div>

        <div className="modern-form-actions">
          <button
            type="submit"
            className="primary-action-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Adding..." : "Add Agenda Item"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddAgendaForm;
