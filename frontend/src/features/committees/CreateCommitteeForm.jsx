import { useState } from "react";
import { createCommittee } from "./committeesApi";

function CreateCommitteeForm({ onCommitteeCreated, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    committee_type: "",
    description: "",
    purpose: "",
    department: "",
    start_date: "",
    end_date: "",
    status: "Active",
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
      const newCommittee = await createCommittee(formData);
      onCommitteeCreated(newCommittee);

      setFormData({
        name: "",
        committee_type: "",
        description: "",
        purpose: "",
        department: "",
        start_date: "",
        end_date: "",
        status: "Active",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="create-committee-form">
      <h2>Create Committee</h2>

      <form onSubmit={handleSubmit}>
        <label>Committee Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Committee Type</label>
        <input
          name="committee_type"
          value={formData.committee_type}
          onChange={handleChange}
          placeholder="Standing Committee, Ad-hoc Committee, etc."
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />

        <label>Purpose</label>
        <textarea
          name="purpose"
          value={formData.purpose}
          onChange={handleChange}
        />

        <label>Department</label>
        <input
          name="department"
          value={formData.department}
          onChange={handleChange}
        />

        <label>Start Date</label>
        <input
          name="start_date"
          type="date"
          value={formData.start_date}
          onChange={handleChange}
        />

        <label>End Date</label>
        <input
          name="end_date"
          type="date"
          value={formData.end_date}
          onChange={handleChange}
        />

        <label>Status</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Active">Active</option>
          <option value="Expired">Expired</option>
          <option value="Archived">Archived</option>
        </select>

        {error && <p className="committees-error">{error}</p>}

        <div className="form-actions">
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Create Committee"}
          </button>

          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreateCommitteeForm;