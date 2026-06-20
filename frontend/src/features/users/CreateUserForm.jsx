import { useState } from "react";
import { createUser } from "./usersApi";

function CreateUserForm({ onUserCreated, onCancel }) {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    department: "",
    position: "",
    role_id: 2,
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "role_id" ? Number(value) : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const newUser = await createUser(formData);
      onUserCreated(newUser);

      setFormData({
        full_name: "",
        email: "",
        password: "",
        department: "",
        position: "",
        role_id: 2,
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
        <p className="form-eyebrow">User Administration</p>
        <h2>Create User</h2>
        <p>Add a new user account and assign the appropriate system role.</p>
      </div>
    </div>

    <form className="modern-form" onSubmit={handleSubmit}>
      <div className="form-grid two-columns">
        <label>
          Full Name
          <input
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            placeholder="Enter full name"
            required
          />
        </label>

        <label>
          Email
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@example.com"
            required
          />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Minimum 6 characters"
            required
            minLength="6"
          />
        </label>

        <label>
          Role
          <select
            name="role_id"
            value={formData.role_id}
            onChange={handleChange}
          >
            <option value={1}>Administrator</option>
            <option value={2}>Committee Secretary</option>
            <option value={3}>Committee Member</option>
            <option value={4}>Viewer / Management</option>
          </select>
        </label>

        <label>
          Department
          <input
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="Department or unit"
          />
        </label>

        <label>
          Position
          <input
            name="position"
            value={formData.position}
            onChange={handleChange}
            placeholder="Job title or position"
          />
        </label>
      </div>

      {error && <p className="users-error">{error}</p>}

      <div className="modern-form-actions">
        <button type="submit" className="primary-action-button" disabled={saving}>
          {saving ? "Saving..." : "Create User"}
        </button>

        <button type="button" className="secondary-action-button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  </section>
);
}

export default CreateUserForm;