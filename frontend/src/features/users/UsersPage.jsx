import { useEffect, useState } from "react";
import {
  createUser,
  getUsers,
  updateUser,
  resetUserPassword,
} from "./usersApi";
import CreateUserForm from "./CreateUserForm";
import EditUserForm from "./EditUserForm";
import ResetPasswordForm from "./ResetPasswordForm";
import "./UsersPage.css";

function UsersPage({ onBack }) {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [passwordResetUser, setPasswordResetUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);

  async function loadUsers() {
    try {
      setLoading(true);
      const usersData = await getUsers();
      setUsers(usersData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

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

  function getCurrentUser() {
    const storedUser = localStorage.getItem("cms_user");

    if (!storedUser) {
      return null;
    }

    return JSON.parse(storedUser);
  }

  async function handleUpdateUser(userData) {
    try {
      setError("");
      const updatedUser = await updateUser(selectedUser.id, userData);

      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.id === selectedUser.id
            ? {
                ...user,
                ...updatedUser,
                roles: [
                  userData.role_id === 1
                    ? "Administrator"
                    : userData.role_id === 2
                      ? "Committee Secretary"
                      : userData.role_id === 3
                        ? "Committee Member"
                        : "Viewer / Management",
                ],
              }
            : user,
        ),
      );

      setSelectedUser(null);
      alert("User updated successfully");
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  }

  async function handleResetPassword(userId, password) {
    try {
      setError("");
      await resetUserPassword(userId, password);

      setPasswordResetUser(null);
      alert("Password reset successfully");
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  }

  async function handleToggleUserStatus(user) {
    const actionText = user.is_active ? "deactivate" : "reactivate";

    const currentUser = getCurrentUser();

    if (currentUser && currentUser.id === user.id && user.is_active) {
      alert("You cannot deactivate your own account while logged in.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to ${actionText} ${user.full_name}?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await updateUser(user.id, {
        full_name: user.full_name,
        email: user.email,
        role_id: getRoleIdFromUser(user),
        is_active: !user.is_active,
      });

      await loadUsers();
      alert(`User ${actionText}d successfully`);
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  }

  return (
    <main className="users-page">
      <header className="users-hero">
        <div>
          <p className="users-eyebrow">Administration</p>
          <h1>User Management</h1>
          <p className="users-subtitle">
            Manage user accounts, assigned roles, and active access status.
          </p>
        </div>

        <div className="users-header-actions">
          <button
            type="button"
            className="primary-action-button"
            onClick={() => setShowCreateForm(true)}
          >
            Create User
          </button>

          <button
            type="button"
            className="secondary-action-button"
            onClick={onBack}
          >
            Back to Dashboard
          </button>
        </div>
      </header>

      {showCreateForm && (
        <CreateUserForm
          onUserCreated={(newUser) => {
            setUsers((prevUsers) => [...prevUsers, newUser]);
            setShowCreateForm(false);
          }}
          onCancel={() => setShowCreateForm(false)}
        />
      )}

      {selectedUser && (
        <EditUserForm
          user={selectedUser}
          onUpdateUser={handleUpdateUser}
          onCancel={() => setSelectedUser(null)}
        />
      )}

      {passwordResetUser && (
        <ResetPasswordForm
          user={passwordResetUser}
          onResetPassword={handleResetPassword}
          onCancel={() => setPasswordResetUser(null)}
        />
      )}

      <section className="users-card">
        <div className="users-table-header">
          <div>
            <h2>System Users</h2>
            <p>
              {users.length} user account{users.length === 1 ? "" : "s"} found
            </p>
          </div>
        </div>
        {loading && <p>Loading users...</p>}

        {error && <p className="users-error">{error}</p>}

        {!loading && !error && (
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Position</th>
                <th>Roles</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.full_name}</td>
                  <td>{user.email}</td>
                  <td>{user.department}</td>
                  <td>{user.position}</td>
                  <td>{user.roles.join(", ")}</td>
                  <td>
                    <span
                      className={
                        user.is_active
                          ? "status-badge active"
                          : "status-badge inactive"
                      }
                    >
                      {user.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        type="button"
                        className="table-link-button edit"
                        onClick={() => setSelectedUser(user)}
                      >
                        Edit user
                      </button>

                      <button
                        type="button"
                        className="table-link-button"
                        onClick={() => setPasswordResetUser(user)}
                      >
                        Reset password
                      </button>

                      <button
                        type="button"
                        className={`table-link-button ${user.is_active ? "danger" : "success"}`}
                        onClick={() => handleToggleUserStatus(user)}
                      >
                        {user.is_active ? "Deactivate" : "Reactivate"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}

export default UsersPage;
