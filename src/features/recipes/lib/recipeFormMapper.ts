import type { RecipeInput, Recipe } from '../model/types';
import type { RecipeFormData } from '../schemas/recipeSchema';

function splitLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitTags(text: string): string[] {
  const tags = text
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
  return [...new Set(tags)];
}

/** Значення форми → domain-вхід (рядки з textarea стають масивами). */
export function formDataToInput(data: RecipeFormData): RecipeInput {
  return {
    name: data.name.trim(),
    cuisine: data.cuisine.trim(),
    difficulty: data.difficulty,
    prepTimeMinutes: data.prepTimeMinutes,
    cookTimeMinutes: data.cookTimeMinutes,
    servings: data.servings,
    caloriesPerServing: data.caloriesPerServing,
    ingredients: splitLines(data.ingredients),
    instructions: splitLines(data.instructions),
    tags: splitTags(data.tags),
  };
}

/** Domain → початкові значення форми. */
export function recipeToFormData(recipe: Recipe): RecipeFormData {
  return {
    name: recipe.name,
    cuisine: recipe.cuisine,
    difficulty: recipe.difficulty,
    prepTimeMinutes: recipe.prepTimeMinutes,
    cookTimeMinutes: recipe.cookTimeMinutes,
    servings: recipe.servings,
    caloriesPerServing: recipe.caloriesPerServing,
    ingredients: recipe.ingredients.join('\n'),
    instructions: recipe.instructions.join('\n'),
    tags: recipe.tags.join(', '),
  };
}

export const emptyRecipeForm: RecipeFormData = {
  name: '',
  cuisine: '',
  difficulty: 'Easy',
  prepTimeMinutes: 15,
  cookTimeMinutes: 20,
  servings: 4,
  caloriesPerServing: 300,
  ingredients: '',
  instructions: '',
  tags: '',
};
