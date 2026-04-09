/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

const demoUsers = {
  admin: {
    role: "admin",
    name: "Aman Admin",
    email: "admin@bagpatmanager.com",
    phone: "+91 9876543210",
    avatar: "",
  },
  user: {
    role: "user",
    name: "Riya User",
    email: "user@bagpatmanager.com",
    phone: "+91 9123456780",
    avatar: "",
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("bm_user");
    return raw ? JSON.parse(raw) : null;
  });

  const login = ({ email, role }) => {
    const baseUser = role === "admin" ? demoUsers.admin : demoUsers.user;
    const nextUser = { ...baseUser, email: email || baseUser.email };
    setUser(nextUser);
    localStorage.setItem("bm_user", JSON.stringify(nextUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("bm_user");
  };

  const updateProfile = (payload) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...payload };
      localStorage.setItem("bm_user", JSON.stringify(next));
      return next;
    });
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
      updateProfile,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
