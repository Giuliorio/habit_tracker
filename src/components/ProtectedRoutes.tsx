import { useAuth } from '@/hooks/useAuth';
import { Navigate, Outlet } from 'react-router';

export default function ProtectedRoutes() {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/login" />;
}
