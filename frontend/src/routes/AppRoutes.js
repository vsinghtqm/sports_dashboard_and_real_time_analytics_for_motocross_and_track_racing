import { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Loader from "../components/Loaders/Loader3";
import RootLayout from "../pages/common/Layout";

import UserRoutes from "../pages/user/Routes";

import ProtectedRoute from "./ProtectedRoute";
import NotFound from "../pages/common/NotFound";

const AppRoutes = () => (
  <Suspense
    fallback={
      <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-all duration-300 ease-in-out z-[100] flex items-center justify-center rounded-lg">
        <Loader />
      </div>
    }
  >
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Navigate to="/auth/login" replace />} />


        <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
          {UserRoutes()}
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </Suspense>
);

export default AppRoutes;
