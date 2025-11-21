import { lazy } from "react";
import { Navigate, Route } from "react-router-dom";

const UserLayout = lazy(() => import("./Layout"));
const Dashboard = lazy(() => import("./Dashboard"));

const UserRoutes = () => (
  <Route path="user" element={<UserLayout />}>
    <Route index element={<Navigate to="dashboard" replace />} />
    <Route path="dashboard" element={<Dashboard />} />
  </Route>
);

export default UserRoutes;
