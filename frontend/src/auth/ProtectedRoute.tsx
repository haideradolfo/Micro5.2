import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  role: 'admin' | 'client';
}

export default function ProtectedRoute({ children, role }: Props) {
  const { authenticated, isAdmin, isClient } = useAuth();

  if (!authenticated) return <Navigate to="/" replace />;

  if (role === 'admin' && !isAdmin) {
    return <Navigate to="/client" replace />;
  }
  if (role === 'client' && !isClient && !isAdmin) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}
