import { useState } from "react";
import "./App.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (username === "admin" && password === "1234") {
      onLogin("admin");
    } else if (username === "user" && password === "1234") {
      onLogin("user");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-new">

      <div className="login-card-new">
        <h1>🔐 Secure Login</h1>

        {/* Username */}
        <label>Username:</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password */}
        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        <p className="hint">admin / 1234 OR user / 1234</p>
      </div>

    </div>
  );
}

export default Login;