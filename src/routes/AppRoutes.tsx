import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MainLayout } from '../layouts/MainLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { ProtectedRoute } from './ProtectedRoute';

import LoginPage from '../pages/LoginPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import ResetPasswordPage from '../pages/ResetPasswordPage';
import RegisterPage from '../pages/RegisterPage';
import AdminPage from '../pages/AdminPage';
import TeacherPage from '../pages/TeacherPage';
import StudentPage from '../pages/StudentPage';
import DocsPage from '../pages/DocsPage';
import NotFoundPage from '../pages/NotFoundPage';

export const AppRoutes: React.FC = () => {
  const { role } = useAuth();

  const RoleBasedDashboard: React.FC = () => {
    if (role === 'dept_admin' || role === 'super_admin') {
      return <AdminPage />;
    }
    if (role === 'teacher') {
      return <TeacherPage />;
    }
    return <StudentPage />;
  };

  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Main Protected Application Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<RoleBasedDashboard />} />
          <Route path="/docs" element={<DocsPage />} />

          {/* Student Specific Routes */}
          <Route element={<ProtectedRoute allowedRoles={['student']} />}>
            <Route path="/student/*" element={<StudentPage />} />
          </Route>

          {/* Teacher Specific Routes */}
          <Route element={<ProtectedRoute allowedRoles={['teacher']} />}>
            <Route path="/teacher/*" element={<TeacherPage />} />
          </Route>

          {/* Admin Specific Routes */}
          <Route
            element={
              <ProtectedRoute allowedRoles={['dept_admin', 'super_admin']} />
            }
          >
            <Route path="/admin/*" element={<AdminPage />} />
          </Route>

          {/* General Fallback / 404 inside layout */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>

      {/* Root Wildcard */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;
