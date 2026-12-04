import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { isAuthError } from '@/shared/api/errors';
import { authRepository } from '../api/authRepository';
import { useAuthStore } from '../store/authStore';
import { authKeys } from './authKeys';

/**
 * Перевіряє збережену сесію після перезавантаження сторінки (GET /auth/me):
 * оновлює роль користувача або завершує сесію, якщо токен недійсний.
 */
export function useSessionSync() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);

  const query = useQuery({
    queryKey: authKeys.me(accessToken),
    queryFn: ({ signal }) => authRepository.getCurrentUser({ signal }),
    enabled: accessToken !== null,
    retry: false,
    staleTime: 5 * 60_000,
  });

  useEffect(() => {
    if (query.data) setUser(query.data);
  }, [query.data, setUser]);

  useEffect(() => {
    if (query.error && isAuthError(query.error)) logout();
  }, [query.error, logout]);
}
