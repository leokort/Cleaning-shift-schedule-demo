import { useState } from "react";
import { DEMO_USERS } from "../data/Data";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Check credentials against demo users
  const handleSubmit = (e) => {
    e.preventDefault();

    const foundUser = DEMO_USERS.find(
      (u) =>
        u.username === username.trim().toLowerCase() && u.password === password,
    );

    if (foundUser) {
      onLogin(foundUser);
    }
  };

  return (
    <div className="box login">
      <h2>Shift Dispatch</h2>

      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="manager / employee / substitute"
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="demo123"
        />

        <button>Sign In</button>
      </form>

      <div>
        <p>Quick Demo Login:</p>
        <div className="gap">
          <button onClick={() => onLogin(DEMO_USERS[0])}>Manager</button>
          <button onClick={() => onLogin(DEMO_USERS[1])}>Employee</button>
          <button onClick={() => onLogin(DEMO_USERS[2])}>Substitute</button>
        </div>
      </div>
    </div>
  );
}
