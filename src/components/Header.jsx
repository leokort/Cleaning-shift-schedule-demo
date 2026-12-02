import { Link } from "react-router-dom";

export default function Header({ user, onReset, onLogout }) {
  return (
    <header className="box row">
      <div>
        <h1>Shift Dispatch</h1>
        <span>
          {user.name} {user.role}
        </span>
      </div>

      {user.role === "manager" && (
        <nav className="gap ">
          <span>|</span>
          <Link to="/manager">Shifts</Link>
          <span>|</span>
          <Link to="/employees">Employees</Link>
          <span>|</span>
        </nav>
      )}

      <div className="gap">
        <button onClick={onReset}>Reset Demo</button>
        <button onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
}
