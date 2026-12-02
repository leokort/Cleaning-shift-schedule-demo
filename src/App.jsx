import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { INITIAL_SHIFTS, INITIAL_EMPLOYEES } from "./data/Data";
import Header from "./components/Header";
import Login from "./pages/Login";
import Schedule from "./pages/Schedule";
import Manager from "./pages/Manager";
import Employees from "./pages/Employees";
import "./App.css";

function App() {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("demo_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      localStorage.removeItem("demo_user");
      return null;
    }
  });

  const [shifts, setShifts] = useState(() => {
    try {
      const saved = localStorage.getItem("demo_shifts");
      const parsed = saved ? JSON.parse(saved) : null;
      if (parsed && parsed.length > 0 && parsed[0].originalEmployeeId) {
        return parsed;
      }
      return INITIAL_SHIFTS;
    } catch {
      return INITIAL_SHIFTS;
    }
  });

  useEffect(() => {
    localStorage.setItem("demo_shifts", JSON.stringify(shifts));
  }, [shifts]);

  const handleLogin = (userObj) => {
    setUser(userObj);
    localStorage.setItem("demo_user", JSON.stringify(userObj));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("demo_user");
  };

  const resetDemo = () => {
    setShifts(INITIAL_SHIFTS);
    localStorage.removeItem("demo_shifts");
  };

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="container">
      <Header user={user} onReset={resetDemo} onLogout={handleLogout} />

      <main className="box">
        <Routes>
          {user.role !== "manager" && (
            <Route
              path="/schedule"
              element={
                <Schedule
                  user={user}
                  shifts={shifts}
                  setShifts={setShifts}
                  employees={INITIAL_EMPLOYEES}
                />
              }
            />
          )}

          {user.role === "manager" && (
            <>
              <Route
                path="/manager"
                element={
                  <Manager
                    shifts={shifts}
                    setShifts={setShifts}
                    employees={INITIAL_EMPLOYEES}
                  />
                }
              />
              <Route
                path="/employees"
                element={<Employees employees={INITIAL_EMPLOYEES} />}
              />
            </>
          )}

          <Route
            path="*"
            element={
              <Navigate
                to={user.role === "manager" ? "/manager" : "/schedule"}
                replace
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
