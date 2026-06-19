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
    <form className="committee-form" onSubmit={handleSubmit}>
      <h3>Add Decision / Resolution</h3>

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
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Brief details of the decision"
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
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
          <option value="Deferred">Deferred</option>
        </select>
      </label>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Adding..." : "Add Decision"}
      </button>
    </form>
  );
}

export default AddDecisionForm;
