export type Difficulty = 'Easy' | 'Medium' | 'Hard';

/** Domain-модель рецепта (UI працює саме з нею, а не з DTO API). */
export interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  totalTimeMinutes: number;
  servings: number;
  difficulty: Difficulty;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  /** id автора: посилання на другу server-side сутність (користувач). */
  authorId: number;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  mealTypes: string[];
}

/** Поля, які редагує форма рецепта. */
export type RecipeInput = Pick<
  Recipe,
  | 'name'
  | 'cuisine'
  | 'difficulty'
  | 'prepTimeMinutes'
  | 'cookTimeMinutes'
  | 'servings'
  | 'caloriesPerServing'
  | 'ingredients'
  | 'instructions'
  | 'tags'
>;

export interface CreateRecipeInput extends RecipeInput {
  authorId: number;
}

/** DTO: відповідь DummyJSON. */
export interface ApiRecipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  image: string;
  rating: number;
  reviewCount: number;
  mealType: string[];
}

export interface RecipesResponse {
  recipes: ApiRecipe[];
  total: number;
  skip: number;
  limit: number;
}

export interface RecipePage {
  recipes: Recipe[];
  total: number;
}
