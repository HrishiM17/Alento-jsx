import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Loader from "../components/Common/Loader";

// Pages
import LoginPage from "../components/Auth/LoginPage";
import OAuthCallback from "../components/Auth/OAuthCallback";
import OnboardingLayout from "../components/Onboarding/OnboardingLayout";
import DashboardLayout from "../components/Dashboard/DashboardLayout";
import ProtectedRoute from "../components/Auth/ProtectedRoute";

const AppRoutes = () => {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="lg" text="Loading application..." />
      </div>
    );
  }

  return (
    <Routes>
      {/* 🔓 Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/auth/callback" element={<OAuthCallback />} />

      {/* 🚀 Onboarding Route */}
      <Route
        path="/onboarding"
        element={
          <ProtectedRoute requireOnboarding={false}>
            <OnboardingLayout />
          </ProtectedRoute>
        }
      />

      {/* 🔒 Protected Routes */}
      <Route
        path="/dashboard/*"
        element={
          <ProtectedRoute requireOnboarding={true}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      />

      {/* 🧭 Default Redirects */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
