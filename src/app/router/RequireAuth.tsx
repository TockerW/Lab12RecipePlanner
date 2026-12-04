import { Navigate, Outlet, useLocation } from 'react-router';
import { useIsAuthenticated } from '@/features/auth/hooks/useRole';

/** Маршрути лише для авторизованих: гість перенаправляється на /login. */
function RequireAuth() {
  const isAuthenticated = useIsAuthenticated();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default RequireAuth;
