import { keepPreviousData, queryOptions } from '@tanstack/react-query';
import { recipeRepository } from '../api/recipeRepository';
import type { RecipeListParams } from '../model/sort';

/** Фабрика ключів: усі ключі рецептів починаються з ['recipes']. */
export const recipeKeys = {
  all: ['recipes'] as const,
  lists: () => [...recipeKeys.all, 'list'] as const,
  list: (params: RecipeListParams) => [...recipeKeys.lists(), params] as const,
  details: () => [...recipeKeys.all, 'detail'] as const,
  detail: (id: number) => [...recipeKeys.details(), id] as const,
  tags: () => [...recipeKeys.all, 'tags'] as const,
};

export function recipeListQueryOptions(params: RecipeListParams) {
  return queryOptions({
    queryKey: recipeKeys.list(params),
    // signal дозволяє TanStack Query скасовувати запит при зміні параметрів.
    queryFn: ({ signal }) => recipeRepository.getPage(params, signal),
    // Під час переходу між сторінками показуємо попередні дані.
    placeholderData: keepPreviousData,
  });
}

export function recipeDetailQueryOptions(id: number) {
  return queryOptions({
    queryKey: recipeKeys.detail(id),
    queryFn: ({ signal }) => recipeRepository.getById(id, signal),
  });
}

export function recipeTagsQueryOptions() {
  return queryOptions({
    queryKey: recipeKeys.tags(),
    queryFn: ({ signal }) => recipeRepository.getTags(signal),
    staleTime: 60 * 60_000,
  });
}
