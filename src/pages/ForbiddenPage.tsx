import { useRole } from '@/features/auth/hooks/useRole';
import { ROLE_LABELS } from '@/features/auth/model/permissions';
import { ButtonLink } from '@/shared/ui/Button';
import EmptyState from '@/shared/ui/EmptyState';

/** 403: користувач авторизований, але його роль не дозволяє відкрити сторінку. */
function ForbiddenPage() {
  const role = useRole();

  return (
    <EmptyState
      title="Доступ заборонено (403)"
      hint={`Ваша роль: ${ROLE_LABELS[role]}. Для цієї сторінки потрібні розширені права.`}
      action={<ButtonLink to="/recipes">До каталогу</ButtonLink>}
    />
  );
}

export default ForbiddenPage;
