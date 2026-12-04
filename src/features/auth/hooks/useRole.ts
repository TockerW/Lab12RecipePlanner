import { can } from '../model/permissions';
import type { Permission } from '../model/permissions';
import type { Role } from '../model/types';
import { useAuthStore } from '../store/authStore';

export function useRole(): Role {
  return useAuthStore((state) => state.user?.role ?? 'guest');
}

export function useIsAuthenticated(): boolean {
  return useAuthStore((state) => state.user !== null && state.accessToken !== null);
}

/** Чи дозволена дія поточній ролі (для відображення елементів інтерфейсу). */
export function useCan(permission: Permission): boolean {
  return can(useRole(), permission);
}
