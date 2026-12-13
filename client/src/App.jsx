import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useNavigate,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ResumeUpload from "./pages/ResumeUpload";

import "./App.css";

function AppLayout() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("resumeSkills");
    setIsLoggedIn(false);
    navigate("/login");
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    navigate("/dashboard");
  };

  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    window.addEventListener("storage", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
    };
  }, []);

  return (
    <div className="app-layout">

      {isLoggedIn && (
        <aside className="sidebar">

          <div className="brand">
            <div className="brand-icon">S</div>
            <div>
              <h2>SkillMatch</h2>
              <span>AI CAREER PLATFORM</span>
            </div>
          </div>

          <p className="menu-label">MAIN MENU</p>

          <nav className="sidebar-nav">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <span>◈</span> Dashboard
            </NavLink>

            <NavLink
              to="/resume-upload"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <span>▤</span> My Resume
            </NavLink>
          </nav>

          <div className="sidebar-bottom">
            <div className="sidebar-help">
              <div className="help-icon">✦</div>
              <strong>Build your career</strong>
              <p>Let AI help you find your next opportunity.</p>
            </div>

            <button className="logout-btn" onClick={logout}>
              ↗ Sign out
            </button>
          </div>

        </aside>
      )}

      <main className={isLoggedIn ? "main-content" : "auth-content"}>

        {isLoggedIn && (
          <header className="topbar">
            <div>
              <span className="topbar-label">WORKSPACE</span>
              <h3>Career Dashboard</h3>
            </div>

            <div className="topbar-right">
              <span className="status-dot"></span>
              <span>AI Assistant Active</span>
              <div className="profile-avatar">S</div>
            </div>
          </header>
        )}

        <div className="page-content">

          <Routes>

            <Route
              path="/"
              element={
                isLoggedIn
                  ? <Navigate to="/dashboard" replace />
                  : <Navigate to="/login" replace />
              }
            />

            <Route
              path="/dashboard"
              element={
                isLoggedIn
                  ? <Dashboard />
                  : <Navigate to="/login" replace />
              }
            />

            <Route
              path="/resume-upload"
              element={
                isLoggedIn
                  ? <ResumeUpload />
                  : <Navigate to="/login" replace />
              }
            />

            <Route
              path="/login"
              element={
                isLoggedIn
                  ? <Navigate to="/dashboard" replace />
                  : <Login onLoginSuccess={handleLoginSuccess} />
              }
            />

            <Route
              path="/register"
              element={
                isLoggedIn
                  ? <Navigate to="/dashboard" replace />
                  : <Register />
              }
            />

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>

        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;