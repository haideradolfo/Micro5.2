import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './auth/AuthContext';
import ProtectedRoute from './auth/ProtectedRoute';

import AdminLayout from './components/AdminLayout';
import ClientLayout from './components/ClientLayout';

import Dashboard from './pages/admin/Dashboard';
import Personnel from './pages/admin/Personnel';
import Plats from './pages/admin/Plats';
import Commandes from './pages/admin/Commandes';
import Reservations from './pages/admin/Reservations';

import Home from './pages/client/Home';
import Menu from './pages/client/Menu';
import Commander from './pages/client/Commander';
import Reserver from './pages/client/Reserver';
import Profile from './pages/client/Profile';
import MesCommandes from './pages/client/MesCommandes';
import MesReservations from './pages/client/MesReservations';
import Unauthorized from './pages/Unauthorized';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
    },
  },
});

function RootRedirect() {
  const { isAdmin } = useAuth();
  return <Navigate to={isAdmin ? '/admin/dashboard' : '/client'} replace />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Admin routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute role="admin">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="personnel" element={<Personnel />} />
              <Route path="plats" element={<Plats />} />
              <Route path="commandes" element={<Commandes />} />
              <Route path="reservations" element={<Reservations />} />
            </Route>

            {/* Client routes */}
            <Route
              path="/client"
              element={
                <ProtectedRoute role="client">
                  <ClientLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Home />} />
              <Route path="menu" element={<Menu />} />
              <Route path="commander" element={<Commander />} />
              <Route path="reserver" element={<Reserver />} />
              <Route path="profile" element={<Profile />} />
              <Route path="mes-commandes" element={<MesCommandes />} />
              <Route path="mes-reservations" element={<MesReservations />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
