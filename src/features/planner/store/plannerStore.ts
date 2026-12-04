import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { NewPlanEntry, PlanEntry } from '../model/types';

interface PlannerState {
  /** План харчування для кожного користувача (ключ — id користувача). */
  byUser: Record<string, PlanEntry[]>;
  addEntry: (userId: number, entry: NewPlanEntry) => void;
  removeEntry: (userId: number, entryId: string) => void;
  clearPlan: (userId: number) => void;
  /** Прибирає рецепт з планів усіх користувачів (після видалення рецепта). */
  purgeRecipe: (recipeId: number) => void;
}

/** Client-owned state: план харчування зберігається лише в браузері (persist). */
export const usePlannerStore = create<PlannerState>()(
  persist(
    (set) => ({
      byUser: {},

      addEntry: (userId, entry) =>
        set((state) => ({
          byUser: {
            ...state.byUser,
            [userId]: [...(state.byUser[userId] ?? []), { ...entry, id: crypto.randomUUID() }],
          },
        })),

      removeEntry: (userId, entryId) =>
        set((state) => ({
          byUser: {
            ...state.byUser,
            [userId]: (state.byUser[userId] ?? []).filter((entry) => entry.id !== entryId),
          },
        })),

      clearPlan: (userId) => set((state) => ({ byUser: { ...state.byUser, [userId]: [] } })),

      purgeRecipe: (recipeId) =>
        set((state) => ({
          byUser: Object.fromEntries(
            Object.entries(state.byUser).map(([userId, entries]) => [
              userId,
              entries.filter((entry) => entry.recipeId !== recipeId),
            ]),
          ),
        })),
    }),
    {
      name: 'recipe-planner:planner',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ byUser: state.byUser }),
    },
  ),
);
