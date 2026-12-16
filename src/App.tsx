import React, { Suspense, lazy, useLayoutEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import UserPrefsSync from './components/UserPrefsSync';
import PageMeta from './components/PageMeta';
import ChatAssistant from './components/chat/ChatAssistant';
import { AppLayout } from './components/layout/AppLayout';
import { BookingProvider } from './components/booking/BookingContext';

// Keep the lightest entry routes eager for first paint.
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Code-split pages for performance
const LearnPage = lazy(() => import('./pages/LearnPage'));
const TermsPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.TermsPage })));
const PrivacyPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.PrivacyPage })));
const PracticeHubPage = lazy(() => import('./pages/PracticeHubPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const GameAnalysisPage = lazy(() => import('./pages/GameAnalysisPage'));
const OpponentPracticePage = lazy(() => import('./pages/OpponentPracticePage'));
const GameReviewPage = lazy(() => import('./pages/GameReviewPage'));
const ReportsPage = lazy(() => import('./pages/ReportsPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const PremiumPage = lazy(() => import('./pages/PremiumPage'));
const PracticePage = lazy(() => import('./pages/PracticePage'));
const StudyPage = lazy(() => import('./pages/StudyPage'));
const LeaderboardPage = lazy(() => import('./components/Leaderboard'));
const BoardDesignPreview = lazy(() => import('./pages/BoardDesignPreview'));
const Board3DPreview = lazy(() => import('./pages/Board3DPreview'));

const RouteFallback: React.FC = () => (
  <div className="flex min-h-[50vh] items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-primary-600 dark:border-slate-700 dark:border-t-emerald-400" />
  </div>
);

// Protected Student Route: signed-in pages only (the sidebar frame is added by AppShell)
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" />;
  }
  return <>{children}</>;
};

// Signed-in visitors go straight to their dashboard instead of the landing page.
const LandingRoute: React.FC = () => {
  const { currentUser } = useAuth();
  return currentUser ? <Navigate to="/dashboard" replace /> : <LandingPage />;
};

// Public Route Component (redirect to dashboard if logged in)
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const location = useLocation();
  const isSignupOnboarding =
    location.pathname === '/register' &&
    sessionStorage.getItem('signupOnboardingInProgress') === 'true';

  return !currentUser || isSignupOnboarding ? <>{children}</> : <Navigate to="/dashboard" />;
};

const AppShell: React.FC = () => {
  const location = useLocation();
  const { currentUser } = useAuth();
  const isLandingPage = location.pathname === '/';
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';
  const isOpenPage = ['/learn', '/practice-hub', '/terms', '/privacy'].includes(location.pathname);
  const isPublicView = !currentUser || isLandingPage || isAuthPage || isOpenPage;

  // The landing and sign-in pages are always light; the saved theme applies after login.
  const { setForceLight } = useTheme();
  useLayoutEffect(() => {
    setForceLight(isPublicView);
  }, [isPublicView, setForceLight]);

  // Signed-in students get the sidebar on every page. Sign-in pages keep the plain navbar.
  const inApp = Boolean(currentUser) && !isAuthPage;

  const routes = (
    <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingRoute />} />
          <Route path="/board-preview" element={<BoardDesignPreview />} />
          <Route path="/board-preview-3d" element={<Board3DPreview />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/practice-hub" element={<PracticeHubPage />} />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <RegisterPage />
              </PublicRoute>
            }
          />
  
          {/* Protected Student Routes (with persistent sidebar layout) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
  
          <Route
            path="/game/:gameId"
            element={
              <ProtectedRoute>
                <GameReviewPage />
              </ProtectedRoute>
            }
          />
  
          <Route
            path="/analyze"
            element={
              <ProtectedRoute>
                <GameAnalysisPage />
              </ProtectedRoute>
            }
          />
  
          <Route
            path="/analyze/practice"
            element={
              <ProtectedRoute>
                <OpponentPracticePage />
              </ProtectedRoute>
            }
          />
  
          <Route
            path="/practice"
            element={
              <ProtectedRoute>
                <PracticePage />
              </ProtectedRoute>
            }
          />
  
          <Route
            path="/leaderboard"
            element={
              <ProtectedRoute>
                <LeaderboardPage />
              </ProtectedRoute>
            }
          />
  
          <Route path="/puzzles" element={<Navigate to="/practice?tab=games" replace />} />
  
          <Route
            path="/study"
            element={
              <ProtectedRoute>
                <StudyPage />
              </ProtectedRoute>
            }
          />
  
          <Route
            path="/reports"
            element={
              <ProtectedRoute>
                <ReportsPage />
              </ProtectedRoute>
            }
          />
  
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
  
          <Route
            path="/premium"
            element={
              <ProtectedRoute>
                <PremiumPage />
              </ProtectedRoute>
            }
          />
  
          <Route path="/settings" element={<Navigate to="/profile" replace />} />
  
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Suspense>
  );

  return (
    <div className="app-canvas min-h-screen">
      <PageMeta />
      {inApp ? (
        <AppLayout>{routes}</AppLayout>
      ) : (
        <>
          <Navbar />
          <div
            className={
              [
                !isLandingPage ? 'pt-14 sm:pt-16' : '',
                // Space for the mobile bottom bar
                !currentUser ? 'pb-16 sm:pb-0' : ''
              ].join(' ').trim() || undefined
            }
          >
            {routes}
          </div>
        </>
      )}
      <ChatAssistant />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <UserPrefsSync />
        <Router>
          <BookingProvider>
            <AppShell />
          </BookingProvider>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
