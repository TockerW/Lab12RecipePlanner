import { ButtonLink } from '@/shared/ui/Button';
import EmptyState from '@/shared/ui/EmptyState';

function NotFoundPage() {
  return (
    <EmptyState
      title="Сторінку не знайдено (404)"
      hint="Перевірте адресу або поверніться до каталогу."
      action={<ButtonLink variant="primary" to="/recipes">До каталогу</ButtonLink>}
    />
  );
}

export default NotFoundPage;
