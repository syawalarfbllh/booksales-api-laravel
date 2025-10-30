// src/components/ProtectedRoute.js
import { Navigate } from "react-router-dom";
import { getRole } from "../services/authService";

function ProtectedRoute({ element: Component, allowedRoles }) {
  const role = getRole();

  if (!role) {
    // Belum login
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(role)) {
    // Role tidak diizinkan
    return <Navigate to="/access-denied" replace />;
  }

  return <Component />;
}

export default ProtectedRoute;
