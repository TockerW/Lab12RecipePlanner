export interface SortOption {
  id: string;
  label: string;
  /** Поле та напрямок для API (sortBy / order); для default не задаються. */
  sortBy?: string;
  order?: 'asc' | 'desc';
}

export const SORT_OPTIONS = [
  { id: 'default', label: 'За замовчуванням' },
  { id: 'name-asc', label: 'Назва: А → Я', sortBy: 'name', order: 'asc' },
  { id: 'rating-desc', label: 'Рейтинг: спочатку високий', sortBy: 'rating', order: 'desc' },
  { id: 'time-asc', label: 'Час підготовки: спочатку швидкі', sortBy: 'prepTimeMinutes', order: 'asc' },
  { id: 'calories-asc', label: 'Калорійність: спочатку нижча', sortBy: 'caloriesPerServing', order: 'asc' },
] as const satisfies readonly SortOption[];

export type RecipeSortId = (typeof SORT_OPTIONS)[number]['id'];

export function isRecipeSortId(value: unknown): value is RecipeSortId {
  return SORT_OPTIONS.some((option) => option.id === value);
}

export interface RecipeListParams {
  q: string;
  tag: string;
  sort: RecipeSortId;
  page: number;
  pageSize: number;
}

export const RECIPES_PAGE_SIZE = 12;
