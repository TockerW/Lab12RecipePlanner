import type { Recipe } from '../model/types';

/**
 * DummyJSON лише імітує POST / PUT / DELETE: зміни на сервері не зберігаються,
 * а створений рецепт неможливо потім отримати (404).
 * Щоб інтерфейс був послідовним після invalidateQueries, repository запам'ятовує
 * успішні зміни в пам'яті на час сесії. Для реального API цей файл не потрібен.
 */
const created = new Map<number, Recipe>();
const patches = new Map<number, Partial<Recipe>>();
const deleted = new Set<number>();

function withTotalTime(recipe: Recipe): Recipe {
  return { ...recipe, totalTimeMinutes: recipe.prepTimeMinutes + recipe.cookTimeMinutes };
}

export const recipeOverlay = {
  /** Унікальний id: API щоразу повертає той самий id для нових рецептів. */
  uniqueId(apiId: number): number {
    let id = apiId;
    while (created.has(id)) id += 1;
    return id;
  },

  addCreated(recipe: Recipe) {
    created.set(recipe.id, recipe);
  },

  getCreated(id: number): Recipe | undefined {
    return created.get(id);
  },

  /** Створені рецепти, найновіші першими. */
  listCreated(): Recipe[] {
    return [...created.values()].reverse();
  },

  createdCount(): number {
    return created.size;
  },

  deletedCount(): number {
    return deleted.size;
  },

  isDeleted(id: number): boolean {
    return deleted.has(id);
  },

  patch(id: number, patch: Partial<Recipe>) {
    const existing = created.get(id);
    if (existing) {
      created.set(id, withTotalTime({ ...existing, ...patch }));
    } else {
      patches.set(id, { ...patches.get(id), ...patch });
    }
  },

  remove(id: number) {
    if (!created.delete(id)) {
      deleted.add(id);
      patches.delete(id);
    }
  },

  /** Накладає локальні зміни на рецепт, отриманий з API. */
  apply(recipe: Recipe): Recipe {
    return withTotalTime({ ...recipe, ...patches.get(recipe.id) });
  },
};
