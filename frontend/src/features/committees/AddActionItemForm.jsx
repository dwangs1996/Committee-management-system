import { useState } from "react";

function AddActionItemForm({ users, onCreateActionItem }) {
  const [formData, setFormData] = useState({
    decision_id: "",
    title: "",
    description: "",
    assigned_user_id: "",
    due_date: "",
    priority: "Medium",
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
      alert("Action item title is required");
      return;
    }

    setIsSubmitting(true);

    try {
      await onCreateActionItem({
        ...formData,
        decision_id: formData.decision_id ? Number(formData.decision_id) : null,
        assigned_user_id: formData.assigned_user_id
          ? Number(formData.assigned_user_id)
          : null,
      });

      setFormData({
        decision_id: "",
        title: "",
        description: "",
        assigned_user_id: "",
        due_date: "",
        priority: "Medium",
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
          <p className="form-eyebrow">Action Tracking</p>
          <h2>Add Action Item</h2>
          <p>
            Create a task, assign responsibility, set priority, and track
            completion status.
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
              placeholder="Example: Prepare implementation timeline"
            />
          </label>

          <label>
            Decision ID
            <input
              type="number"
              name="decision_id"
              value={formData.decision_id}
              onChange={handleChange}
              placeholder="Optional"
            />
          </label>

          <label>
            Assigned To
            <select
              name="assigned_user_id"
              value={formData.assigned_user_id}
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
            Priority
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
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
              placeholder="Brief task description"
            />
          </label>
        </div>

        <div className="modern-form-actions">
          <button
            type="submit"
            className="primary-action-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Adding..." : "Add Action Item"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddActionItemForm;
