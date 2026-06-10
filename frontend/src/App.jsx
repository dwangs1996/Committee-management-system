import { useState } from "react";
import LoginPage from "./features/auth/LoginPage";
import DashboardPage from "./features/dashboard/DashboardPage";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("cms_user");

    if (savedUser) {
      return JSON.parse(savedUser);
    }

    return null;
  });

  function handleLoginSuccess(loggedInUser) {
    setUser(loggedInUser);
  }

  function handleLogout() {
    localStorage.removeItem("cms_token");
    localStorage.removeItem("cms_user");
    setUser(null);
  }

  if (!user) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return <DashboardPage user={user} onLogout={handleLogout} />;
}

export default App;