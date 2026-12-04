import { useRequirePermission } from '@/features/auth/hooks/useRequirePermission';
import { Button } from '@/shared/ui/Button';
import { useUiStore } from '@/shared/store/uiStore';
import { useFavorites } from '../hooks/useFavorites';

interface FavoriteButtonProps {
  recipeId: number;
  recipeName: string;
}

function FavoriteButton({ recipeId, recipeName }: FavoriteButtonProps) {
  const { isFavorite, toggle } = useFavorites();
  const requirePermission = useRequirePermission();
  const showToast = useUiStore((state) => state.showToast);
  const active = isFavorite(recipeId);

  const handleClick = () => {
    // Для гостя: підказка та перехід на /login, а не просто прихована кнопка.
    if (!requirePermission('favorites:manage')) return;
    toggle(recipeId);
    showToast(active ? 'Видалено з обраного.' : `«${recipeName}» додано до обраного.`, 'info');
  };

  return (
    <Button
      variant={active ? 'primary' : 'secondary'}
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? `Прибрати «${recipeName}» з обраного` : `Додати «${recipeName}» до обраного`}
    >
      {active ? '♥ В обраному' : '♡ В обране'}
    </Button>
  );
}

export default FavoriteButton;
