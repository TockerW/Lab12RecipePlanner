import { HttpError } from '@/shared/api/errors';
import { httpClient } from '@/shared/api/httpClient';
import { SORT_OPTIONS } from '../model/sort';
import type { RecipeListParams } from '../model/sort';
import type {
  ApiRecipe,
  CreateRecipeInput,
  Difficulty,
  Recipe,
  RecipeInput,
  RecipePage,
  RecipesResponse,
} from '../model/types';
import { recipeOverlay } from './recipeOverlay';

const RECIPES_PATH = '/recipes';

function toDifficulty(value: string): Difficulty {
  return value === 'Medium' || value === 'Hard' ? value : 'Easy';
}

/** DTO → domain: єдине місце, де враховується формат відповіді API. */
function toRecipe(dto: ApiRecipe): Recipe {
  return {
    id: dto.id,
    name: dto.name,
    ingredients: dto.ingredients,
    instructions: dto.instructions,
    prepTimeMinutes: dto.prepTimeMinutes,
    cookTimeMinutes: dto.cookTimeMinutes,
    totalTimeMinutes: dto.prepTimeMinutes + dto.cookTimeMinutes,
    servings: dto.servings,
    difficulty: toDifficulty(dto.difficulty),
    cuisine: dto.cuisine,
    caloriesPerServing: dto.caloriesPerServing,
    tags: dto.tags,
    authorId: dto.userId,
    imageUrl: dto.image,
    rating: dto.rating,
    reviewCount: dto.reviewCount,
    mealTypes: dto.mealType,
  };
}

/** domain → тіло запиту POST/PUT. */
function toRequestBody(input: Partial<RecipeInput>) {
  return { ...input };
}

async function getPage(params: RecipeListParams, signal?: AbortSignal): Promise<RecipePage> {
  const { q, tag, sort, page, pageSize } = params;
  const sortOption = SORT_OPTIONS.find((option) => option.id === sort);
  const isUnfiltered = !q && !tag;

  // API не вміє поєднувати пошук і тег: пошук має пріоритет.
  let path = RECIPES_PATH;
  if (q) path = `${RECIPES_PATH}/search`;
  else if (tag) path = `${RECIPES_PATH}/tag/${encodeURIComponent(tag)}`;

  const data = await httpClient.get<RecipesResponse>(path, {
    signal,
    query: {
      q: q || undefined,
      limit: pageSize,
      skip: (page - 1) * pageSize,
      sortBy: sortOption && 'sortBy' in sortOption ? sortOption.sortBy : undefined,
      order: sortOption && 'order' in sortOption ? sortOption.order : undefined,
    },
  });

  const apiRecipes = data.recipes
    .filter((dto) => !recipeOverlay.isDeleted(dto.id))
    .map((dto) => recipeOverlay.apply(toRecipe(dto)));
  // Створені в цій сесії рецепти показуємо на початку першої сторінки каталогу.
  const createdRecipes = isUnfiltered && page === 1 ? recipeOverlay.listCreated() : [];
  const totalAdjustment = isUnfiltered
    ? recipeOverlay.createdCount() - recipeOverlay.deletedCount()
    : 0;

  return {
    recipes: [...createdRecipes, ...apiRecipes],
    total: Math.max(0, data.total + totalAdjustment),
  };
}

async function getById(id: number, signal?: AbortSignal): Promise<Recipe> {
  const createdRecipe = recipeOverlay.getCreated(id);
  if (createdRecipe) return createdRecipe;
  if (recipeOverlay.isDeleted(id)) throw new HttpError(404, 'Not Found');

  const dto = await httpClient.get<ApiRecipe>(`${RECIPES_PATH}/${id}`, { signal });
  return recipeOverlay.apply(toRecipe(dto));
}

async function getTags(signal?: AbortSignal): Promise<string[]> {
  return httpClient.get<string[]>(`${RECIPES_PATH}/tags`, { signal });
}

async function create(input: CreateRecipeInput): Promise<Recipe> {
  const { authorId, ...fields } = input;
  const response = await httpClient.post<{ id: number }>(
    `${RECIPES_PATH}/add`,
    { ...toRequestBody(fields), userId: authorId },
    { auth: true },
  );

  const recipe: Recipe = {
    ...fields,
    id: recipeOverlay.uniqueId(response.id),
    totalTimeMinutes: fields.prepTimeMinutes + fields.cookTimeMinutes,
    authorId,
    imageUrl: '',
    rating: 0,
    reviewCount: 0,
    mealTypes: [],
  };
  recipeOverlay.addCreated(recipe);
  return recipe;
}

async function update(id: number, input: RecipeInput): Promise<Recipe> {
  // Створені локально рецепти на сервері не існують (DummyJSON відповів би 404).
  if (!recipeOverlay.getCreated(id)) {
    await httpClient.put<unknown>(`${RECIPES_PATH}/${id}`, toRequestBody(input), { auth: true });
  }
  recipeOverlay.patch(id, input);
  return getById(id);
}

async function remove(id: number): Promise<void> {
  if (!recipeOverlay.getCreated(id)) {
    await httpClient.delete<unknown>(`${RECIPES_PATH}/${id}`, { auth: true });
  }
  recipeOverlay.remove(id);
}

/** Repository ховає endpoint-и, формат DTO та mapping від UI. */
export const recipeRepository = { getPage, getById, getTags, create, update, delete: remove };
