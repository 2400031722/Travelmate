import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const linkStyle = ({ isActive }) => ({
  marginRight: "1.2rem",
  textDecoration: "none",
  fontWeight: isActive ? "700" : "500",
  color: isActive ? "#1d4ed8" : "#1e293b",
});

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header
      style={{
        borderBottom: "2px solid #e2e8f0",
        padding: "0.9rem 1.5rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#ffffff",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <Link
        to="/"
        style={{
          textDecoration: "none",
          fontWeight: 700,
          color: "#2563eb",
          fontSize: "1.2rem",
        }}
      >
        TravelMate
      </Link>

      {/* Navigation */}
      <nav style={{ display: "flex", alignItems: "center" }}>
        <NavLink to="/" style={linkStyle}>
          Home
        </NavLink>

        {user && (
          <>
            <NavLink to="/dashboard" style={linkStyle}>
              Dashboard
            </NavLink>
            <NavLink to="/homestays" style={linkStyle}>
              Homestays
            </NavLink>
            <NavLink to="/attractions" style={linkStyle}>
              Attractions
            </NavLink>
            <NavLink to="/reviews" style={linkStyle}>
              Reviews
            </NavLink>
          </>
        )}
      </nav>

      {/* Auth Buttons */}
      <div style={{ display: "flex", alignItems: "center" }}>
        {user ? (
          <>
            <span style={{ marginRight: "1rem", fontSize: "0.9rem" }}>
              Hi, <strong>{user.name}</strong> ({user.role})
            </span>
            <button
              onClick={logout}
              style={{
                background: "#ef4444",
                border: "none",
                padding: "0.4rem 0.9rem",
                borderRadius: "6px",
                color: "#fff",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              <button
                style={{
                  marginRight: "0.6rem",
                  background: "#2563eb",
                  border: "none",
                  padding: "0.4rem 0.9rem",
                  borderRadius: "6px",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Login
              </button>
            </Link>
            <Link to="/register">
              <button
                style={{
                  background: "#1e293b",
                  border: "none",
                  padding: "0.4rem 0.9rem",
                  borderRadius: "6px",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Register
              </button>
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
