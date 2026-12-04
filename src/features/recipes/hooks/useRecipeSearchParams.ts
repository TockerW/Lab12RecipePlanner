import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { RECIPES_PAGE_SIZE, isRecipeSortId } from '../model/sort';
import type { RecipeListParams, RecipeSortId } from '../model/sort';

/**
 * Пошук, тег, сортування та сторінка живуть в URL:
 * /recipes?q=pizza&tag=Italian&sort=rating-desc&page=2
 * URL — єдине джерело правди для цих параметрів.
 */
export function useRecipeSearchParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawSort = searchParams.get('sort');
  const rawPage = Number(searchParams.get('page'));

  const params: RecipeListParams = {
    q: searchParams.get('q') ?? '',
    tag: searchParams.get('tag') ?? '',
    sort: isRecipeSortId(rawSort) ? rawSort : 'default',
    page: Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1,
    pageSize: RECIPES_PAGE_SIZE,
  };

  // null видаляє параметр. Зміна фільтрів повертає на першу сторінку.
  const update = useCallback(
    (changes: Record<string, string | null>) => {
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        Object.entries(changes).forEach(([key, value]) => {
          if (value === null) next.delete(key);
          else next.set(key, value);
        });
        return next;
      });
    },
    [setSearchParams],
  );

  const setQuery = useCallback(
    (value: string) => update({ q: value || null, page: null }),
    [update],
  );
  const setTag = useCallback(
    (value: string) => update({ tag: value || null, page: null }),
    [update],
  );
  const setSort = useCallback(
    (value: RecipeSortId) => update({ sort: value === 'default' ? null : value, page: null }),
    [update],
  );
  const setPage = useCallback(
    (value: number) => update({ page: value <= 1 ? null : String(value) }),
    [update],
  );

  return { params, setQuery, setTag, setSort, setPage };
}
