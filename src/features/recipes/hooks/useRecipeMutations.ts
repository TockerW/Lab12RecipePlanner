import { useMutation, useQueryClient } from '@tanstack/react-query';
import { assertPermission } from '@/features/auth/lib/assertPermission';
import { useAuthStore } from '@/features/auth/store/authStore';
import { PermissionError } from '@/shared/api/errors';
import { useUiStore } from '@/shared/store/uiStore';
import { recipeRepository } from '../api/recipeRepository';
import type { RecipeInput } from '../model/types';
import { recipeKeys } from '../queries/recipeQueries';

/** Створення рецепта (admin): POST /recipes/add. */
export function useCreateRecipe() {
  const queryClient = useQueryClient();
  const showToast = useUiStore((state) => state.showToast);

  return useMutation({
    mutationFn: async (input: RecipeInput) => {
      assertPermission('recipe:create');
      const user = useAuthStore.getState().user;
      if (!user) throw new PermissionError('Потрібно увійти в систему.');
      return recipeRepository.create({ ...input, authorId: user.id });
    },
    onSuccess: async (recipe) => {
      queryClient.setQueryData(recipeKeys.detail(recipe.id), recipe);
      await queryClient.invalidateQueries({ queryKey: recipeKeys.lists() });
      showToast(`Рецепт «${recipe.name}» створено.`);
    },
  });
}

/** Редагування рецепта (moderator, admin): PUT /recipes/:id. */
export function useUpdateRecipe() {
  const queryClient = useQueryClient();
  const showToast = useUiStore((state) => state.showToast);

  return useMutation({
    mutationFn: async ({ id, input }: { id: number; input: RecipeInput }) => {
      assertPermission('recipe:update');
      return recipeRepository.update(id, input);
    },
    onSuccess: async (recipe) => {
      queryClient.setQueryData(recipeKeys.detail(recipe.id), recipe);
      await queryClient.invalidateQueries({ queryKey: recipeKeys.lists() });
      showToast('Зміни збережено.');
    },
  });
}

/** Видалення рецепта (admin): DELETE /recipes/:id. */
export function useDeleteRecipe() {
  const queryClient = useQueryClient();
  const showToast = useUiStore((state) => state.showToast);

  return useMutation({
    mutationFn: async (id: number) => {
      assertPermission('recipe:delete');
      await recipeRepository.delete(id);
      return id;
    },
    onSuccess: async (id) => {
      queryClient.removeQueries({ queryKey: recipeKeys.detail(id) });
      await queryClient.invalidateQueries({ queryKey: recipeKeys.lists() });
      showToast('Рецепт видалено.');
    },
  });
}
