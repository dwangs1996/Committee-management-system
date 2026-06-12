import { useState } from "react";
import LoginPage from "./features/auth/LoginPage";
import DashboardPage from "./features/dashboard/DashboardPage";
import UsersPage from "./features/users/UsersPage";
import CommitteesPage from "./features/committees/CommitteesPage";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("cms_user");

    if (savedUser) {
      return JSON.parse(savedUser);
    }

    return null;
  });

  const [currentPage, setCurrentPage] = useState("dashboard");

  function handleLoginSuccess(loggedInUser) {
    setUser(loggedInUser);
    setCurrentPage("dashboard");
  }

  function handleLogout() {
    localStorage.removeItem("cms_token");
    localStorage.removeItem("cms_user");
    setUser(null);
    setCurrentPage("dashboard");
  }

  if (!user) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  if (currentPage === "users") {
    return <UsersPage onBack={() => setCurrentPage("dashboard")} />;
  }

  if (currentPage === "committees") {
  return <CommitteesPage onBack={() => setCurrentPage("dashboard")} />;
  }

  return (
    <DashboardPage
      user={user}
      onLogout={handleLogout}
      onOpenUsers={() => setCurrentPage("users")}
      onOpenCommittees={() => setCurrentPage("committees")}
    />
  );
}

export default App;