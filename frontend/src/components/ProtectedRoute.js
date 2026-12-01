import { Navigate } from 'react-router-dom';
import { isLoggedIn } from '../auth';

// Only logged-in users may see the wrapped page
export function ProtectedRoute({ children }) {
  return isLoggedIn() ? children : <Navigate to="/" replace />;
}

// Login / Register: if you're already logged in, skip straight to the dashboard
export function GuestRoute({ children }) {
  return isLoggedIn() ? <Navigate to="/dashboard" replace /> : children;
}
