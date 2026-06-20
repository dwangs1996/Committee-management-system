import { useState } from "react";

function ResetPasswordForm({ user, onResetPassword, onCancel }) {
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    setIsSubmitting(true);

    try {
      await onResetPassword(user.id, password);
      setPassword("");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="modern-form-card">
      <div className="modern-form-header">
        <div>
          <p className="form-eyebrow">User Administration</p>
          <h2>Reset Password</h2>
          <p>
            Set a new password for <strong>{user.full_name}</strong>.
          </p>
        </div>
      </div>

      <form className="modern-form" onSubmit={handleSubmit}>
        <div className="form-grid one-column">
          <label>
            New Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Minimum 6 characters"
            />
          </label>
        </div>

        <div className="modern-form-actions">
          <button
            type="submit"
            className="primary-action-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Reset Password"}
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

export default ResetPasswordForm;
