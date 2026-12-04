import { z } from 'zod';

const requiredNumber = (message: string) => z.number({ error: message });

export const recipeFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Назва має містити щонайменше 2 символи.')
    .max(100, 'Назва має містити не більше 100 символів.'),
  cuisine: z
    .string()
    .trim()
    .min(1, 'Вкажіть кухню.')
    .max(40, 'Назва кухні має містити не більше 40 символів.'),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  prepTimeMinutes: requiredNumber('Вкажіть час підготовки.')
    .int('Вкажіть ціле число.')
    .min(1, 'Мінімум 1 хвилина.')
    .max(1440, 'Максимум 1440 хвилин.'),
  cookTimeMinutes: requiredNumber('Вкажіть час приготування.')
    .int('Вкажіть ціле число.')
    .min(0, 'Не може бути від’ємним.')
    .max(1440, 'Максимум 1440 хвилин.'),
  servings: requiredNumber('Вкажіть кількість порцій.')
    .int('Вкажіть ціле число.')
    .min(1, 'Мінімум 1 порція.')
    .max(50, 'Максимум 50 порцій.'),
  caloriesPerServing: requiredNumber('Вкажіть калорійність.')
    .int('Вкажіть ціле число.')
    .min(0, 'Не може бути від’ємною.')
    .max(5000, 'Максимум 5000 ккал.'),
  ingredients: z.string().trim().min(1, 'Додайте хоча б один інгредієнт.'),
  instructions: z.string().trim().min(1, 'Додайте хоча б один крок.'),
  tags: z.string().trim(),
});

export type RecipeFormData = z.infer<typeof recipeFormSchema>;
