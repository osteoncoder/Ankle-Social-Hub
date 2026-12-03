import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HubProvider } from './context/HubContext';
import AppShell from './layouts/AppShell';
import ToastContainer from './components/common/ToastContainer';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import CreatePostPage from './pages/CreatePostPage';
import SocialChannelsPage from './pages/SocialChannelsPage';
import ContentCalendarPage from './pages/ContentCalendarPage';
import PublishingQueuePage from './pages/PublishingQueuePage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function WorkspaceRoute({ children }) {
  return <AppShell>{children}</AppShell>;
}

export default function App() {
  return (
    <HubProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Marketing & Auth Pages */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* Authenticated SaaS Workspace Pages */}
          <Route
            path="/dashboard"
            element={
              <WorkspaceRoute>
                <DashboardPage />
              </WorkspaceRoute>
            }
          />
          <Route
            path="/create-post"
            element={
              <WorkspaceRoute>
                <CreatePostPage />
              </WorkspaceRoute>
            }
          />
          <Route
            path="/channels"
            element={
              <WorkspaceRoute>
                <SocialChannelsPage />
              </WorkspaceRoute>
            }
          />
          <Route
            path="/calendar"
            element={
              <WorkspaceRoute>
                <ContentCalendarPage />
              </WorkspaceRoute>
            }
          />
          <Route
            path="/queue"
            element={
              <WorkspaceRoute>
                <PublishingQueuePage />
              </WorkspaceRoute>
            }
          />
          <Route
            path="/analytics"
            element={
              <WorkspaceRoute>
                <AnalyticsPage />
              </WorkspaceRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <WorkspaceRoute>
                <SettingsPage />
              </WorkspaceRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </HubProvider>
  );
}
