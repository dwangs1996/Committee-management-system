import { useState } from "react";
import LoginPage from "./features/auth/LoginPage";
import DashboardPage from "./features/dashboard/DashboardPage";
import UsersPage from "./features/users/UsersPage";
import CommitteesPage from "./features/committees/CommitteesPage";
import CommitteeDetailsPage from "./features/committees/CommitteeDetailsPage";
import MeetingDetailsPage from "./features/committees/MeetingDetailsPage";
import MeetingsPage from "./features/committees/MeetingsPage";
import ActionItemsPage from "./features/committees/ActionItemsPage";
import ReportsPage from "./features/dashboard/ReportsPage";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("cms_user");

    if (savedUser) {
      return JSON.parse(savedUser);
    }

    return null;
  });

  const [currentPage, setCurrentPage] = useState("dashboard");
  const [selectedCommittee, setSelectedCommittee] = useState(null);
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  function handleLoginSuccess(loggedInUser) {
    setUser(loggedInUser);
    setCurrentPage("dashboard");
  }

  function handleLogout() {
    localStorage.removeItem("cms_token");
    localStorage.removeItem("cms_user");
    setUser(null);
    setCurrentPage("dashboard");
    setSelectedCommittee(null);
  }

  if (!user) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  if (currentPage === "users") {
    return <UsersPage onBack={() => setCurrentPage("dashboard")} />;
  }

  if (currentPage === "meeting-details" && selectedMeeting) {
    return (
      <MeetingDetailsPage
        meeting={selectedMeeting}
        onBack={() => setCurrentPage("committee-details")}
      />
    );
  }

  if (currentPage === "committees") {
    return (
      <CommitteesPage
        onBack={() => setCurrentPage("dashboard")}
        onOpenCommittee={(committee) => {
          setSelectedCommittee(committee);
          setCurrentPage("committee-details");
        }}
      />
    );
  }

  if (currentPage === "committee-details" && selectedCommittee) {
    return (
      <CommitteeDetailsPage
        committee={selectedCommittee}
        onBack={() => setCurrentPage("committees")}
        onSelectMeeting={(meeting) => {
          setSelectedMeeting(meeting);
          setCurrentPage("meeting-details");
        }}
      />
    );
  }

  if (currentPage === "meetings") {
    return (
      <MeetingsPage
        onBack={() => setCurrentPage("dashboard")}
        onSelectMeeting={(meeting) => {
          setSelectedMeeting(meeting);
          setCurrentPage("meeting-details");
        }}
      />
    );
  }

  if (currentPage === "actions") {
    return <ActionItemsPage onBack={() => setCurrentPage("dashboard")} />;
  }

  if (currentPage === "reports") {
  return <ReportsPage onBack={() => setCurrentPage("dashboard")} />;
}

  return (
    <DashboardPage
      user={user}
      onLogout={handleLogout}
      onOpenUsers={() => setCurrentPage("users")}
      onOpenCommittees={() => setCurrentPage("committees")}
      onNavigate={setCurrentPage}
    />
  );
}

export default App;
