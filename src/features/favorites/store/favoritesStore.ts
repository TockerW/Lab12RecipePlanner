import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface FavoritesState {
  /** id обраних рецептів для кожного користувача (ключ — id користувача). */
  byUser: Record<string, number[]>;
  toggle: (userId: number, recipeId: number) => void;
  /** Видаляє рецепт з обраного всіх користувачів (після видалення рецепта). */
  purgeRecipe: (recipeId: number) => void;
}

/** Client-owned state: обране зберігається лише в браузері (persist). */
export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      byUser: {},

      toggle: (userId, recipeId) =>
        set((state) => {
          const current = state.byUser[userId] ?? [];
          const next = current.includes(recipeId)
            ? current.filter((id) => id !== recipeId)
            : [...current, recipeId];
          return { byUser: { ...state.byUser, [userId]: next } };
        }),

      purgeRecipe: (recipeId) =>
        set((state) => ({
          byUser: Object.fromEntries(
            Object.entries(state.byUser).map(([userId, ids]) => [
              userId,
              ids.filter((id) => id !== recipeId),
            ]),
          ),
        })),
    }),
    {
      name: 'recipe-planner:favorites',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ byUser: state.byUser }),
    },
  ),
);
