import { useAuthStore } from '@/features/auth/store/authStore';
import type { NewPlanEntry, PlanEntry } from '../model/types';
import { usePlannerStore } from '../store/plannerStore';

const EMPTY: PlanEntry[] = [];

/** План харчування поточного користувача (для гостя порожній). */
export function usePlanner() {
  const userId = useAuthStore((state) => state.user?.id);
  const entries = usePlanEntries(userId);
  const addEntryInStore = usePlannerStore((state) => state.addEntry);
  const removeEntryInStore = usePlannerStore((state) => state.removeEntry);
  const clearPlanInStore = usePlannerStore((state) => state.clearPlan);

  return {
    entries,
    addEntry: (entry: NewPlanEntry) => {
      if (userId !== undefined) addEntryInStore(userId, entry);
    },
    removeEntry: (entryId: string) => {
      if (userId !== undefined) removeEntryInStore(userId, entryId);
    },
    clearPlan: () => {
      if (userId !== undefined) clearPlanInStore(userId);
    },
  };
}

function usePlanEntries(userId: number | undefined): PlanEntry[] {
  const entries = usePlannerStore((state) =>
    userId === undefined ? undefined : state.byUser[userId],
  );
  return entries ?? EMPTY;
}
