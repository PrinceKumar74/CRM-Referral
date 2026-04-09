import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";

export function RoleRoute({ allowedRoles = [], redirectTo }) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length && !allowedRoles.includes(user.role)) {
    const fallback = redirectTo || (user.role === "admin" ? "/admin/dashboard" : "/user/dashboard");
    return <Navigate to={fallback} replace />;
  }

  return <Outlet />;
}
