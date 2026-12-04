import { Link, NavLink, Outlet } from 'react-router';
import { useLogout } from '@/features/auth/hooks/useAuthMutations';
import { useSessionSync } from '@/features/auth/hooks/useSessionSync';
import { useRole } from '@/features/auth/hooks/useRole';
import RoleBadge from '@/features/auth/components/RoleBadge';
import { useAuthStore } from '@/features/auth/store/authStore';
import AddToPlanDialog from '@/features/planner/components/AddToPlanDialog';
import ThemeToggle from '@/features/theme/components/ThemeToggle';
import { Button } from '@/shared/ui/Button';
import { ToastHost } from '@/shared/ui/Toast';
import './AppLayout.scss';

function getLinkClassName({ isActive }: { isActive: boolean }) {
  return `app-layout__link${isActive ? ' app-layout__link--active' : ''}`;
}

/** Спільний layout: шапка з навігацією, тема, сесія, область контенту (Outlet). */
function AppLayout() {
  useSessionSync();
  const user = useAuthStore((state) => state.user);
  const role = useRole();
  const logout = useLogout();

  return (
    <div className="app-layout">
      <header className="app-layout__header">
        <Link className="app-layout__brand" to="/recipes">
          🍲 Recipe Planner
        </Link>

        <nav className="app-layout__nav" aria-label="Основна навігація">
          <NavLink to="/recipes" className={getLinkClassName}>
            Рецепти
          </NavLink>
          <NavLink to="/favorites" className={getLinkClassName}>
            Обране
          </NavLink>
          <NavLink to="/planner" className={getLinkClassName}>
            План
          </NavLink>
        </nav>

        <div className="app-layout__session">
          <ThemeToggle />
          {user ? (
            <>
              <span className="app-layout__user">
                {user.username} <RoleBadge role={role} />
              </span>
              <Button onClick={logout}>Вийти</Button>
            </>
          ) : (
            <NavLink to="/login" className={getLinkClassName}>
              Увійти
            </NavLink>
          )}
        </div>
      </header>

      <main className="app-layout__content">
        <Outlet />
      </main>

      <AddToPlanDialog />
      <ToastHost />
    </div>
  );
}

export default AppLayout;
