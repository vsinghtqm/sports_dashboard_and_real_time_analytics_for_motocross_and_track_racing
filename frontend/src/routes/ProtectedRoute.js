// src/components/ProtectedRoute.js
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import Forbidden from "../pages/common/Forbidden";

const ProtectedRoute = ({ allowedRoles }) => {
  const { authenticated, role } = useSelector((state) => state.auth);

  console.log(authenticated, role);
  if (!authenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  if (!allowedRoles.includes(role)) {
    return <Forbidden />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
