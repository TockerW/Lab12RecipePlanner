import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useRecipe } from '@/features/recipes/hooks/useRecipeQueries';
import { useUiStore } from '@/shared/store/uiStore';
import { Button } from '@/shared/ui/Button';
import Dialog from '@/shared/ui/Dialog';
import FormField from '@/shared/ui/FormField';
import { Input, Select } from '@/shared/ui/Input';
import { usePlanner } from '../hooks/usePlanner';
import { DAYS, DAY_LABELS, SLOTS, SLOT_LABELS } from '../model/types';
import { planSchema } from '../schemas/planSchema';
import type { PlanFormData } from '../schemas/planSchema';
import './AddToPlanDialog.scss';

function AddToPlanForm({ recipeId, onClose }: { recipeId: number; onClose: () => void }) {
  const recipe = useRecipe(recipeId);
  const { addEntry } = usePlanner();
  const showToast = useUiStore((state) => state.showToast);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PlanFormData>({
    resolver: zodResolver(planSchema),
    defaultValues: { day: 'mon', slot: 'dinner', servings: recipe.data?.servings ?? 2 },
  });

  // Предметна операція форми: запис у client-owned план харчування.
  const submit = handleSubmit((values) => {
    addEntry({ recipeId, ...values });
    showToast(`Додано до плану: ${DAY_LABELS[values.day]}, ${SLOT_LABELS[values.slot].toLowerCase()}.`);
    onClose();
  });

  return (
    <form className="add-to-plan" onSubmit={submit} noValidate>
      <p className="add-to-plan__recipe">
        {recipe.data ? recipe.data.name : 'Завантаження рецепта...'}
      </p>

      <div className="add-to-plan__row">
        <FormField label="День" htmlFor="plan-day">
          <Select id="plan-day" {...register('day')}>
            {DAYS.map((day) => (
              <option key={day} value={day}>
                {DAY_LABELS[day]}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label="Прийом їжі" htmlFor="plan-slot">
          <Select id="plan-slot" {...register('slot')}>
            {SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {SLOT_LABELS[slot]}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormField label="Кількість порцій" htmlFor="plan-servings" error={errors.servings?.message}>
        <Input
          id="plan-servings"
          type="number"
          min={1}
          max={12}
          invalid={Boolean(errors.servings)}
          aria-describedby={errors.servings ? 'plan-servings-error' : undefined}
          {...register('servings', { valueAsNumber: true })}
        />
      </FormField>

      <div className="add-to-plan__actions">
        <Button type="submit" variant="primary">
          Додати до плану
        </Button>
        <Button onClick={onClose}>Скасувати</Button>
      </div>
    </form>
  );
}

/** Діалог «Додати до плану»: відкривається з картки та зі сторінки рецепта (стан у uiStore). */
function AddToPlanDialog() {
  const recipeId = useUiStore((state) => state.planDialogRecipeId);
  const closePlanDialog = useUiStore((state) => state.closePlanDialog);

  return (
    <Dialog open={recipeId !== null} title="Додати до плану харчування" onClose={closePlanDialog}>
      {recipeId !== null && (
        <AddToPlanForm key={recipeId} recipeId={recipeId} onClose={closePlanDialog} />
      )}
    </Dialog>
  );
}

export default AddToPlanDialog;
