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
    <section className="create-user-form">
      <h2>Create User</h2>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          required
          minLength="6"
        />

        <label>Department</label>
        <input
          name="department"
          value={formData.department}
          onChange={handleChange}
        />

        <label>Position</label>
        <input
          name="position"
          value={formData.position}
          onChange={handleChange}
        />

        <label>Role</label>
        <select name="role_id" value={formData.role_id} onChange={handleChange}>
          <option value={1}>Administrator</option>
          <option value={2}>Committee Secretary</option>
          <option value={3}>Committee Member</option>
          <option value={4}>Viewer / Management</option>
        </select>

        {error && <p className="users-error">{error}</p>}

        <div className="form-actions">
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Create User"}
          </button>

          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreateUserForm;