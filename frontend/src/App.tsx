import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth.js';
import { ThemeProvider } from './hooks/useTheme.js';
import { ErrorBoundary } from './components/common/ErrorBoundary.js';

// Layouts
import { PublicLayout } from './layouts/PublicLayout.js';
import { AdminLayout } from './layouts/AdminLayout.js';

// Public Pages
import { HomePage } from './pages/HomePage.js';
import { AboutPage } from './pages/AboutPage.js';
import { ProjectsPage } from './pages/ProjectsPage.js';
import { ProjectDetailPage } from './pages/ProjectDetailPage.js';
import { ExperiencePage } from './pages/ExperiencePage.js';
import { AchievementsPage } from './pages/AchievementsPage.js';
import { JournalPage } from './pages/JournalPage.js';
import { ArticleDetailPage } from './pages/ArticleDetailPage.js';
import { GalleryPage } from './pages/GalleryPage.js';
import { ContactPage } from './pages/ContactPage.js';

// Admin Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage.js';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage.js';
import { AdminProjectsPage } from './pages/admin/AdminProjectsPage.js';
import { AdminExperiencesPage } from './pages/admin/AdminExperiencesPage.js';
import { AdminOrganizationsPage } from './pages/admin/AdminOrganizationsPage.js';
import { AdminCertificatesPage } from './pages/admin/AdminCertificatesPage.js';
import { AdminAchievementsPage } from './pages/admin/AdminAchievementsPage.js';
import { AdminArticlesPage } from './pages/admin/AdminArticlesPage.js';
import { AdminGalleryPage } from './pages/admin/AdminGalleryPage.js';
import { AdminMessagesPage } from './pages/admin/AdminMessagesPage.js';
import { AdminProfileSettingsPage } from './pages/admin/AdminProfileSettingsPage.js';

export function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Section */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                <Route path="/experience" element={<ExperiencePage />} />
                <Route path="/achievements" element={<AchievementsPage />} />
                <Route path="/journal" element={<JournalPage />} />
                <Route path="/journal/:slug" element={<ArticleDetailPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />
              </Route>

              {/* Admin Login Portal */}
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Secured Admin CMS */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="projects" element={<AdminProjectsPage />} />
                <Route path="experiences" element={<AdminExperiencesPage />} />
                <Route path="organizations" element={<AdminOrganizationsPage />} />
                <Route path="certificates" element={<AdminCertificatesPage />} />
                <Route path="achievements" element={<AdminAchievementsPage />} />
                <Route path="articles" element={<AdminArticlesPage />} />
                <Route path="gallery" element={<AdminGalleryPage />} />
                <Route path="messages" element={<AdminMessagesPage />} />
                <Route path="settings" element={<AdminProfileSettingsPage />} />
              </Route>

              {/* Catch-all redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
