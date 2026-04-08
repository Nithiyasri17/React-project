import { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import UserDashboard from "./UserDashboard";

function App() {
  const [role, setRole] = useState(null);

  if (!role) {
    return <Login onLogin={setRole} />;
  }

  if (role === "admin") {
    return <Dashboard onLogout={() => setRole(null)} />;
  }

  if (role === "user") {
    return <UserDashboard onLogout={() => setRole(null)} />;
  }

  return null;
}

export default App;