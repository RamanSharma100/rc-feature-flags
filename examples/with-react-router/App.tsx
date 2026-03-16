/**
 * Example: With React Router v6
 *
 * Demonstrates:
 * - Using <PrivateRoute> to guard routes behind a feature flag
 * - Redirecting to a fallback route when the flag is off
 * - Loading state handling
 */

import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { FeatureFlagProvider, PrivateRoute } from 'rc-feature-flags';

declare module 'rc-feature-flags' {
  interface Register {
    flags: {
      betaAccess: boolean;
      adminPanel: boolean;
    };
  }
}

// ─── Pages ────────────────────────────────────────────────────────────
const HomePage = () => <h1>🏠 Home</h1>;
const BetaPage = () => <h1>🧪 Beta Page (flag-gated)</h1>;
const AdminPage = () => <h1>🔐 Admin Panel (flag-gated)</h1>;
const NotFoundPage = () => <h1>404 — Not Found</h1>;
const AccessDeniedPage = () => <h1>🚫 Access Denied</h1>;

// ─── Nav ──────────────────────────────────────────────────────────────
const Nav = () => (
  <nav style={{ display: 'flex', gap: 16, padding: 16, borderBottom: '1px solid #ccc' }}>
    <Link to="/">Home</Link>
    <Link to="/beta">Beta</Link>
    <Link to="/admin">Admin</Link>
  </nav>
);

// ─── Routes ───────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      {/* betaAccess=true → BetaPage, otherwise → /access-denied */}
      <Route
        path="/beta"
        element={
          <PrivateRoute
            flag="betaAccess"
            fallback={<Navigate to="/access-denied" replace />}
          >
            <BetaPage />
          </PrivateRoute>
        }
      />

      {/* adminPanel=false → redirect to home */}
      <Route
        path="/admin"
        element={
          <PrivateRoute
            flag="adminPanel"
            fallback={<Navigate to="/" replace />}
          >
            <AdminPage />
          </PrivateRoute>
        }
      />

      <Route path="/access-denied" element={<AccessDeniedPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────
export default function App() {
  return (
    <FeatureFlagProvider
      initialFlags={{
        betaAccess: true,   // ← toggle this to test routing
        adminPanel: false,  // ← toggle this to test routing
      }}
    >
      <BrowserRouter>
        <Nav />
        <AppRoutes />
      </BrowserRouter>
    </FeatureFlagProvider>
  );
}
