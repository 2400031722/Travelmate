import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // {name, role}

  useEffect(() => {
    const saved = localStorage.getItem("tm_user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  function login(email, password) {
    const users = JSON.parse(localStorage.getItem("tm_users") || "[]");
    const found = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!found) throw new Error("Invalid credentials");
    setUser(found);
    localStorage.setItem("tm_user", JSON.stringify(found));
  }

  function register(name, email, password, role) {
    const users = JSON.parse(localStorage.getItem("tm_users") || "[]");
    if (users.some((u) => u.email === email)) {
      throw new Error("Email already registered");
    }
    const newUser = { name, email, password, role };
    const updated = [...users, newUser];
    localStorage.setItem("tm_users", JSON.stringify(updated));
    setUser(newUser);
    localStorage.setItem("tm_user", JSON.stringify(newUser));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("tm_user");
  }

  const value = { user, login, logout, register };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
