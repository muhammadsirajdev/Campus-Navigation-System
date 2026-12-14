import { Navigate } from 'react-router-dom';
import { homeRoute, useAuth } from '../AuthContext';

// Only logged-in users (optionally of one role) may open the page
export default function ProtectedRoute({ role, children }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to={homeRoute(user)} replace />;
  return children;
}
