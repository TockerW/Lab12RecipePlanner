import { PermissionError } from '@/shared/api/errors';
import { can } from '../model/permissions';
import type { Permission } from '../model/permissions';
import { useAuthStore } from '../store/authStore';

/**
 * Перевірка перед мутацією (не покладаємось лише на приховування кнопок).
 * Кидає PermissionError, якщо поточна роль не має права.
 */
export function assertPermission(permission: Permission): void {
  const user = useAuthStore.getState().user;
  if (!user) throw new PermissionError('Потрібно увійти в систему.');
  if (!can(user.role, permission)) throw new PermissionError();
}
