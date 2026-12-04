import { Navigate, Outlet, useLocation } from 'react-router';
import { useCan, useIsAuthenticated } from '@/features/auth/hooks/useRole';
import type { Permission } from '@/features/auth/model/permissions';
import ForbiddenPage from '@/pages/ForbiddenPage';

/**
 * Рольовий доступ до маршруту: гість → /login, авторизований без потрібної ролі → 403.
 */
function RequirePermission({ permission }: { permission: Permission }) {
  const isAuthenticated = useIsAuthenticated();
  const allowed = useCan(permission);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return allowed ? <Outlet /> : <ForbiddenPage />;
}

export default RequirePermission;
