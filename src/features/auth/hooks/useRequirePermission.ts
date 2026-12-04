import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useUiStore } from '@/shared/store/uiStore';
import { can } from '../model/permissions';
import type { Permission } from '../model/permissions';
import { useRole } from './useRole';

/**
 * Перевірка права перед дією. Гість отримує підказку й потрапляє на /login
 * (після входу повертається назад), користувач без потрібної ролі — повідомлення.
 * Повертає true, якщо дію можна виконувати.
 */
export function useRequirePermission() {
  const role = useRole();
  const showToast = useUiStore((state) => state.showToast);
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(
    (permission: Permission): boolean => {
      if (can(role, permission)) return true;

      if (role === 'guest') {
        showToast('Щоб виконати цю дію, увійдіть у систему.', 'info');
        navigate('/login', { state: { from: location } });
      } else {
        showToast('Недостатньо прав для цієї дії.', 'error');
      }
      return false;
    },
    [role, showToast, navigate, location],
  );
}
