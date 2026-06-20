import { useState } from "react";

function AddDecisionForm({ users, onCreateDecision }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    responsible_user_id: "",
    due_date: "",
    status: "Open",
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
      alert("Decision title is required");
      return;
    }

    setIsSubmitting(true);

    try {
      await onCreateDecision({
        ...formData,
        responsible_user_id: formData.responsible_user_id
          ? Number(formData.responsible_user_id)
          : null,
      });

      setFormData({
        title: "",
        description: "",
        responsible_user_id: "",
        due_date: "",
        status: "Open",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="modern-form-card">
      <div className="modern-form-header">
        <div>
          <p className="form-eyebrow">Meeting Decision</p>
          <h2>Add Decision / Resolution</h2>
          <p>
            Record a decision, assign a responsible person, and track its
            status.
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
              placeholder="Example: Approve ICT procurement plan"
            />
          </label>

          <label>
            Responsible Person
            <select
              name="responsible_user_id"
              value={formData.responsible_user_id}
              onChange={handleChange}
            >
              <option value="">Not assigned</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.full_name} ({user.email})
                </option>
              ))}
            </select>
          </label>

          <label>
            Due Date
            <input
              type="date"
              name="due_date"
              value={formData.due_date}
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
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Deferred">Deferred</option>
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
              placeholder="Brief details of the decision"
            />
          </label>
        </div>

        <div className="modern-form-actions">
          <button
            type="submit"
            className="primary-action-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Adding..." : "Add Decision"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddDecisionForm;
