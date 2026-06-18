import { useState } from "react";

function formatDateForInput(dateValue) {
  if (!dateValue) {
    return "";
  }

  return dateValue.substring(0, 10);
}

function EditCommitteeForm({ committee, onUpdateCommittee }) {
  const [formData, setFormData] = useState({
    name: committee.name || "",
    committee_type: committee.committee_type || "",
    description: committee.description || "",
    purpose: committee.purpose || "",
    department: committee.department || "",
    start_date: formatDateForInput(committee.start_date),
    end_date: formatDateForInput(committee.end_date),
    status: committee.status || "Active",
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

    if (!formData.name.trim()) {
      alert("Committee name is required");
      return;
    }

    setIsSubmitting(true);

    try {
      await onUpdateCommittee(formData);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="committee-form" onSubmit={handleSubmit}>
      <h3>Edit Committee</h3>

      <label>
        Committee Name
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
      </label>

      <label>
        Committee Type
        <input
          type="text"
          name="committee_type"
          value={formData.committee_type}
          onChange={handleChange}
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
      </label>

      <label>
        Purpose
        <textarea
          name="purpose"
          value={formData.purpose}
          onChange={handleChange}
        />
      </label>

      <label>
        Department
        <input
          type="text"
          name="department"
          value={formData.department}
          onChange={handleChange}
        />
      </label>

      <label>
        Start Date
        <input
          type="date"
          name="start_date"
          value={formData.start_date}
          onChange={handleChange}
        />
      </label>

      <label>
        End Date
        <input
          type="date"
          name="end_date"
          value={formData.end_date}
          onChange={handleChange}
        />
      </label>

      <label>
        Status
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Completed">Completed</option>
          <option value="Archived">Archived</option>
        </select>
      </label>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Save Committee Changes"}
      </button>
    </form>
  );
}

export default EditCommitteeForm;