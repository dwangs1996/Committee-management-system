import { useState } from "react";

function getRoleIdFromUser(user) {
  if (!user.roles || user.roles.length === 0) {
    return 4;
  }

  const roleName = user.roles[0];

  if (roleName === "Administrator") {
    return 1;
  }

  if (roleName === "Committee Secretary") {
    return 2;
  }

  if (roleName === "Committee Member") {
    return 3;
  }

  return 4;
}

function EditUserForm({ user, onUpdateUser, onCancel }) {
  const [formData, setFormData] = useState({
    full_name: user.full_name || "",
    email: user.email || "",
    role_id: getRoleIdFromUser(user),
    is_active: user.is_active,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : name === "role_id" ? Number(value) : value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.full_name.trim()) {
      alert("Full name is required");
      return;
    }

    if (!formData.email.trim()) {
      alert("Email is required");
      return;
    }

    setIsSubmitting(true);

    try {
      await onUpdateUser(formData);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="committee-form" onSubmit={handleSubmit}>
      <h3>Edit User</h3>

      <label>
        Full Name
        <input
          type="text"
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
        />
      </label>

      <label>
        Email
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </label>

      <label>
        Role
        <select name="role_id" value={formData.role_id} onChange={handleChange}>
          <option value={1}>Administrator</option>
          <option value={2}>Committee Secretary</option>
          <option value={3}>Committee Member</option>
          <option value={4}>Viewer / Management</option>
        </select>
      </label>

      <label>
        <input
          type="checkbox"
          name="is_active"
          checked={formData.is_active}
          onChange={handleChange}
        />
        Active user
      </label>

      <div className="form-toggle-row">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save User Changes"}
        </button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default EditUserForm;