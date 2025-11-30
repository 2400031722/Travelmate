import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Homestays from "./pages/Homestays.jsx";
import Attractions from "./pages/Attractions.jsx";
import Reviews from "./pages/Reviews.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import NotFound from "./pages/NotFound.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import { useAuth } from "./context/AuthContext.jsx";

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <p style={{ padding: "2rem" }}>Please login to access this page.</p>;
  }

  return children;
}

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main style={{ padding: "1.5rem", maxWidth: 1200, margin: "0 auto" }}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Role-based main dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Protected feature pages */}
          <Route
            path="/homestays"
            element={
              <ProtectedRoute>
                <Homestays />
              </ProtectedRoute>
            }
          />

          <Route
            path="/attractions"
            element={
              <ProtectedRoute>
                <Attractions />
              </ProtectedRoute>
            }
          />

          <Route
            path="/reviews"
            element={
              <ProtectedRoute>
                <Reviews />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
