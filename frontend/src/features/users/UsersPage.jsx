import { useEffect, useState } from "react";
import { getUsers } from "./usersApi";
import CreateUserForm from "./CreateUserForm";
import "./UsersPage.css";

function UsersPage({ onBack }) {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    async function loadUsers() {
      try {
        const usersData = await getUsers();
        setUsers(usersData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  return (
    <main className="users-page">
      <header className="users-header">
        <div>
          <h1>User Management</h1>
          <p>View system users and their assigned roles.</p>
        </div>

        <div className="users-header-actions">
            <button onClick={() => setShowCreateForm(true)}>Create User</button>
            <button onClick={onBack}>Back to Dashboard</button>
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

      <section className="users-card">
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
                  <td>{user.is_active ? "Active" : "Inactive"}</td>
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