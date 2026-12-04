import type { Role } from './types';

/** Дії, доступ до яких залежить від ролі (authorization). */
export type Permission =
  | 'favorites:manage'
  | 'planner:manage'
  | 'recipe:create'
  | 'recipe:update'
  | 'recipe:delete';

const USER_PERMISSIONS: readonly Permission[] = ['favorites:manage', 'planner:manage'];

/**
 * Матриця ролей:
 * - guest: лише перегляд каталогу й деталей;
 * - user: + обране та план харчування;
 * - moderator: + редагування рецептів;
 * - admin: + створення та видалення рецептів.
 */
const PERMISSIONS_BY_ROLE: Record<Role, readonly Permission[]> = {
  guest: [],
  user: USER_PERMISSIONS,
  moderator: [...USER_PERMISSIONS, 'recipe:update'],
  admin: [...USER_PERMISSIONS, 'recipe:update', 'recipe:create', 'recipe:delete'],
};

export function can(role: Role, permission: Permission): boolean {
  return PERMISSIONS_BY_ROLE[role].includes(permission);
}

export const ROLE_LABELS: Record<Role, string> = {
  guest: 'Гість',
  user: 'Користувач',
  moderator: 'Модератор',
  admin: 'Адміністратор',
};
