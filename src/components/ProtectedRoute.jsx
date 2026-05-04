import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {

  const roles = JSON.parse(localStorage.getItem("roles") || "[]");

  if (!roles || roles.length === 0) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !roles.some(r => allowedRoles.includes(r))) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;