import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import VerifyEmail from './pages/VerifyEmail.jsx';
import Dashboard from './pages/Dashboard.jsx';
import UrlAnalytics from './pages/UrlAnalytics.jsx';
import NotFound from './pages/NotFound.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const location = useLocation();

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register' ||
    location.pathname.startsWith('/verify-email');

  return (
    <div className="min-h-screen bg-slate-950">
      {!isAuthPage && <Navbar />}

      <main
        className={
          isAuthPage
            ? 'min-h-screen'
            : 'min-h-[calc(100vh-80px)] bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(124,58,237,0.16),transparent_35%),linear-gradient(135deg,#020617,#0f172a,#020617)] px-4 py-8 sm:px-6 lg:px-8'
        }
      >
        <div className={isAuthPage ? '' : 'mx-auto max-w-7xl'}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/verify-email/:token" element={<VerifyEmail />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/urls/:id"
              element={
                <ProtectedRoute>
                  <UrlAnalytics />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}