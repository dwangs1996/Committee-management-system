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
    <form className="committee-form" onSubmit={handleSubmit}>
      <h3>Add Action Item</h3>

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
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Brief task description"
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
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
          <option value="Deferred">Deferred</option>
        </select>
      </label>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Adding..." : "Add Action Item"}
      </button>
    </form>
  );
}

export default AddActionItemForm;
