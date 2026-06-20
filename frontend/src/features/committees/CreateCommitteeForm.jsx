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
  <section className="modern-form-card">
    <div className="modern-form-header">
      <div>
        <p className="form-eyebrow">Committee Setup</p>
        <h2>Create Committee</h2>
        <p>
          Register a new committee with its purpose, department, timeline, and status.
        </p>
      </div>
    </div>

    <form className="modern-form" onSubmit={handleSubmit}>
      <div className="form-grid two-columns">
        <label>
          Committee Name
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter committee name"
            required
          />
        </label>

        <label>
          Committee Type
          <input
            name="committee_type"
            value={formData.committee_type}
            onChange={handleChange}
            placeholder="Standing Committee, Ad-hoc Committee, etc."
          />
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
          Status
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Expired">Expired</option>
            <option value="Archived">Archived</option>
          </select>
        </label>

        <label>
          Start Date
          <input
            name="start_date"
            type="date"
            value={formData.start_date}
            onChange={handleChange}
          />
        </label>

        <label>
          End Date
          <input
            name="end_date"
            type="date"
            value={formData.end_date}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="form-grid one-column">
        <label>
          Description
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Briefly describe this committee"
          />
        </label>

        <label>
          Purpose
          <textarea
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
            placeholder="State the main purpose of this committee"
          />
        </label>
      </div>

      {error && <p className="committees-error">{error}</p>}

      <div className="modern-form-actions">
        <button type="submit" className="primary-action-button" disabled={saving}>
          {saving ? "Saving..." : "Create Committee"}
        </button>

        <button type="button" className="secondary-action-button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  </section>
);
}

export default CreateCommitteeForm;