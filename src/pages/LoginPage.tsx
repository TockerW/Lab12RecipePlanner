import { Navigate, useLocation } from 'react-router';
import LoginForm from '@/features/auth/components/LoginForm';
import { useIsAuthenticated } from '@/features/auth/hooks/useRole';
import './LoginPage.scss';

/** Шлях, звідки користувача відправили на /login (state.from), або /recipes. */
function getRedirectPath(state: unknown): string {
  if (typeof state === 'object' && state !== null && 'from' in state) {
    const from = (state as { from?: { pathname?: string; search?: string } }).from;
    if (from?.pathname) return `${from.pathname}${from.search ?? ''}`;
  }
  return '/recipes';
}

function LoginPage() {
  const isAuthenticated = useIsAuthenticated();
  const location = useLocation();

  // Після успішного входу (або якщо вже авторизований) повертаємо назад.
  if (isAuthenticated) {
    return <Navigate to={getRedirectPath(location.state)} replace />;
  }

  return (
    <section className="login-page">
      <LoginForm />
    </section>
  );
}

export default LoginPage;
