import { useQueries, useQuery } from '@tanstack/react-query';
import type { RecipeListParams } from '../model/sort';
import {
  recipeDetailQueryOptions,
  recipeListQueryOptions,
  recipeTagsQueryOptions,
} from '../queries/recipeQueries';

export function useRecipes(params: RecipeListParams) {
  return useQuery(recipeListQueryOptions(params));
}

export function useRecipe(id: number) {
  return useQuery(recipeDetailQueryOptions(id));
}

export function useRecipeTags() {
  return useQuery(recipeTagsQueryOptions());
}

/** Деталі кількох рецептів за id (обране, план): кожен запит кешується окремо. */
export function useRecipesByIds(ids: number[]) {
  return useQueries({
    queries: ids.map((id) => recipeDetailQueryOptions(id)),
    combine: (results) => ({
      recipes: results.flatMap((result) => (result.data ? [result.data] : [])),
      isPending: results.some((result) => result.isPending),
      failedCount: results.filter((result) => result.isError).length,
      refetchFailed: () => {
        results.forEach((result) => {
          if (result.isError) void result.refetch();
        });
      },
    }),
  });
}
