import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = () => {

  const authState = useSelector((state) => state.auth);

  const isInitialized = authState.isInitialized;
  const isAuthenticated = authState.status;
  const user = authState.userData;

  const userRole = user?.role;

  const location = useLocation();

  // wait for initialization
  if (!isInitialized) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-blue-600">Loading session...</p>
      </div>
    );
  }

  // not logged in
  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  const path = location.pathname;

  if (path.startsWith("/admin-dashboard") && userRole !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  if (path.startsWith("/department-dashboard") && userRole !== "department") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;