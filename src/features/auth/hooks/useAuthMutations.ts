import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useUiStore } from '@/shared/store/uiStore';
import { authRepository } from '../api/authRepository';
import type { LoginFormData } from '../schemas/loginSchema';
import { useAuthStore } from '../store/authStore';
import { authKeys } from './authKeys';

/** Login: POST /auth/login, потім GET /auth/me (отримуємо роль користувача). */
export function useLogin() {
  const queryClient = useQueryClient();
  const setSession = useAuthStore((state) => state.setSession);
  const showToast = useUiStore((state) => state.showToast);

  return useMutation({
    mutationFn: async (credentials: LoginFormData) => {
      const { accessToken } = await authRepository.login(credentials);
      const user = await authRepository.getCurrentUser({ token: accessToken });
      return { accessToken, user };
    },
    onSuccess: ({ accessToken, user }) => {
      setSession(accessToken, user);
      queryClient.setQueryData(authKeys.me(accessToken), user);
      showToast(`Вітаємо, ${user.firstName}!`);
    },
  });
}

const PROTECTED_PATHS = ['/favorites', '/planner'];

function isProtectedPath(pathname: string): boolean {
  return (
    PROTECTED_PATHS.some((path) => pathname.startsWith(path)) ||
    pathname.endsWith('/new') ||
    pathname.endsWith('/edit')
  );
}

export function useLogout() {
  const queryClient = useQueryClient();
  const logout = useAuthStore((state) => state.logout);
  const showToast = useUiStore((state) => state.showToast);
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(() => {
    logout();
    queryClient.removeQueries({ queryKey: authKeys.all });
    showToast('Ви вийшли із системи.', 'info');
    // Захищені сторінки стали недоступні — повертаємо до каталогу.
    if (isProtectedPath(location.pathname)) navigate('/recipes', { replace: true });
  }, [logout, queryClient, showToast, navigate, location.pathname]);
}
