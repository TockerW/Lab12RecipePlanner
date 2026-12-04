import { useAuthStore } from '@/features/auth/store/authStore';
import { useFavoritesStore } from '../store/favoritesStore';

const EMPTY: number[] = [];

/** Обране поточного користувача (для гостя порожнє). */
export function useFavorites() {
  const userId = useAuthStore((state) => state.user?.id);
  const ids = useFavoritesStore((state) => (userId === undefined ? undefined : state.byUser[userId]));
  const toggleInStore = useFavoritesStore((state) => state.toggle);

  const favoriteIds = ids ?? EMPTY;

  return {
    favoriteIds,
    isFavorite: (recipeId: number) => favoriteIds.includes(recipeId),
    toggle: (recipeId: number) => {
      if (userId !== undefined) toggleInStore(userId, recipeId);
    },
  };
}
