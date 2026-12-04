import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { getErrorMessage } from '@/shared/api/errors';
import { Button } from '@/shared/ui/Button';
import FormField from '@/shared/ui/FormField';
import { Input, Select, Textarea } from '@/shared/ui/Input';
import { emptyRecipeForm, formDataToInput, recipeToFormData } from '../lib/recipeFormMapper';
import type { Recipe, RecipeInput } from '../model/types';
import { recipeFormSchema } from '../schemas/recipeSchema';
import type { RecipeFormData } from '../schemas/recipeSchema';
import './RecipeForm.scss';

interface RecipeFormProps {
  mode: 'create' | 'edit';
  recipe?: Recipe;
  isPending: boolean;
  error: unknown;
  onSubmit: (input: RecipeInput) => void;
  onCancel: () => void;
}

/** Одна форма для створення та редагування рецепта (React Hook Form + Zod). */
function RecipeForm({ mode, recipe, isPending, error, onSubmit, onCancel }: RecipeFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RecipeFormData>({
    resolver: zodResolver(recipeFormSchema),
    defaultValues: recipe ? recipeToFormData(recipe) : emptyRecipeForm,
  });

  const submit = handleSubmit((values) => onSubmit(formDataToInput(values)));

  const describedBy = (field: keyof RecipeFormData) =>
    errors[field] ? `recipe-${field}-error` : undefined;

  return (
    <form className="recipe-form" onSubmit={submit} noValidate>
      <FormField label="Назва" htmlFor="recipe-name" error={errors.name?.message}>
        <Input
          id="recipe-name"
          invalid={Boolean(errors.name)}
          aria-describedby={describedBy('name')}
          {...register('name')}
        />
      </FormField>

      <div className="recipe-form__row">
        <FormField label="Кухня" htmlFor="recipe-cuisine" error={errors.cuisine?.message}>
          <Input
            id="recipe-cuisine"
            invalid={Boolean(errors.cuisine)}
            aria-describedby={describedBy('cuisine')}
            {...register('cuisine')}
          />
        </FormField>

        <FormField label="Складність" htmlFor="recipe-difficulty">
          <Select id="recipe-difficulty" {...register('difficulty')}>
            <option value="Easy">Легко</option>
            <option value="Medium">Середньо</option>
            <option value="Hard">Складно</option>
          </Select>
        </FormField>
      </div>

      <div className="recipe-form__row recipe-form__row--four">
        <FormField label="Підготовка, хв" htmlFor="recipe-prepTimeMinutes" error={errors.prepTimeMinutes?.message}>
          <Input
            id="recipe-prepTimeMinutes"
            type="number"
            invalid={Boolean(errors.prepTimeMinutes)}
            aria-describedby={describedBy('prepTimeMinutes')}
            {...register('prepTimeMinutes', { valueAsNumber: true })}
          />
        </FormField>

        <FormField label="Приготування, хв" htmlFor="recipe-cookTimeMinutes" error={errors.cookTimeMinutes?.message}>
          <Input
            id="recipe-cookTimeMinutes"
            type="number"
            invalid={Boolean(errors.cookTimeMinutes)}
            aria-describedby={describedBy('cookTimeMinutes')}
            {...register('cookTimeMinutes', { valueAsNumber: true })}
          />
        </FormField>

        <FormField label="Порцій" htmlFor="recipe-servings" error={errors.servings?.message}>
          <Input
            id="recipe-servings"
            type="number"
            invalid={Boolean(errors.servings)}
            aria-describedby={describedBy('servings')}
            {...register('servings', { valueAsNumber: true })}
          />
        </FormField>

        <FormField label="Ккал/порція" htmlFor="recipe-caloriesPerServing" error={errors.caloriesPerServing?.message}>
          <Input
            id="recipe-caloriesPerServing"
            type="number"
            invalid={Boolean(errors.caloriesPerServing)}
            aria-describedby={describedBy('caloriesPerServing')}
            {...register('caloriesPerServing', { valueAsNumber: true })}
          />
        </FormField>
      </div>

      <FormField
        label="Інгредієнти"
        htmlFor="recipe-ingredients"
        hint="Кожен інгредієнт з нового рядка."
        error={errors.ingredients?.message}
      >
        <Textarea
          id="recipe-ingredients"
          rows={5}
          invalid={Boolean(errors.ingredients)}
          aria-describedby={describedBy('ingredients')}
          {...register('ingredients')}
        />
      </FormField>

      <FormField
        label="Кроки приготування"
        htmlFor="recipe-instructions"
        hint="Кожен крок з нового рядка."
        error={errors.instructions?.message}
      >
        <Textarea
          id="recipe-instructions"
          rows={5}
          invalid={Boolean(errors.instructions)}
          aria-describedby={describedBy('instructions')}
          {...register('instructions')}
        />
      </FormField>

      <FormField label="Теги" htmlFor="recipe-tags" hint="Через кому: Pasta, Italian." error={errors.tags?.message}>
        <Input id="recipe-tags" {...register('tags')} />
      </FormField>

      {error !== null && error !== undefined && (
        <p className="recipe-form__error" role="alert">
          {getErrorMessage(error)}
        </p>
      )}

      <div className="recipe-form__actions">
        <Button
          type="submit"
          variant="primary"
          loading={isPending}
          loadingLabel="Збереження..."
        >
          {error ? 'Спробувати ще' : mode === 'create' ? 'Створити рецепт' : 'Зберегти зміни'}
        </Button>
        <Button onClick={onCancel} disabled={isPending}>
          Скасувати
        </Button>
      </div>
    </form>
  );
}

export default RecipeForm;
