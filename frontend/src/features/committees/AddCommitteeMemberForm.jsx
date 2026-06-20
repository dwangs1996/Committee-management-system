import { useState } from "react";
import { addCommitteeMember } from "./committeesApi";

function AddCommitteeMemberForm({
  committeeId,
  users,
  onMemberAdded,
  onCancel,
}) {
  const [formData, setFormData] = useState({
    user_id: "",
    committee_role: "Member",
    appointment_date: "",
    expiry_date: "",
    status: "Active",
    remarks: "",
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "user_id" ? Number(value) : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const newMember = await addCommitteeMember(committeeId, formData);
      onMemberAdded(newMember);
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
          <p className="form-eyebrow">Committee Membership</p>
          <h2>Add Committee Member</h2>
          <p>
            Assign a user to this committee with role, appointment dates, and
            membership status.
          </p>
        </div>
      </div>

      <form className="modern-form" onSubmit={handleSubmit}>
        <div className="form-grid two-columns">
          <label>
            User
            <select
              name="user_id"
              value={formData.user_id}
              onChange={handleChange}
              required
            >
              <option value="">Select user</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.full_name} - {user.email}
                </option>
              ))}
            </select>
          </label>

          <label>
            Committee Role
            <select
              name="committee_role"
              value={formData.committee_role}
              onChange={handleChange}
              required
            >
              <option value="Chairperson">Chairperson</option>
              <option value="Member Secretary">Member Secretary</option>
              <option value="Member">Member</option>
              <option value="Observer">Observer</option>
              <option value="External Member">External Member</option>
            </select>
          </label>

          <label>
            Appointment Date
            <input
              name="appointment_date"
              type="date"
              value={formData.appointment_date}
              onChange={handleChange}
            />
          </label>

          <label>
            Expiry Date
            <input
              name="expiry_date"
              type="date"
              value={formData.expiry_date}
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
              <option value="Active">Active</option>
              <option value="Ended">Ended</option>
              <option value="Removed">Removed</option>
            </select>
          </label>
        </div>

        <div className="form-grid one-column">
          <label>
            Remarks
            <textarea
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              placeholder="Optional notes about the committee member"
            />
          </label>
        </div>

        {error && <p className="committees-error">{error}</p>}

        <div className="modern-form-actions">
          <button
            type="submit"
            className="primary-action-button"
            disabled={saving}
          >
            {saving ? "Saving..." : "Add Member"}
          </button>

          <button
            type="button"
            className="secondary-action-button"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddCommitteeMemberForm;
