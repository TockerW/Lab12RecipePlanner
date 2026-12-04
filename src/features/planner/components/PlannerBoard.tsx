import { Link } from 'react-router';
import { useRecipesByIds } from '@/features/recipes/hooks/useRecipeQueries';
import type { Recipe } from '@/features/recipes/model/types';
import { Button } from '@/shared/ui/Button';
import { DAYS, DAY_LABELS, SLOTS, SLOT_LABELS } from '../model/types';
import type { PlanEntry } from '../model/types';
import './PlannerBoard.scss';

interface PlannerBoardProps {
  entries: PlanEntry[];
  onRemove: (entryId: string) => void;
}

function PlannerBoard({ entries, onRemove }: PlannerBoardProps) {
  const recipeIds = [...new Set(entries.map((entry) => entry.recipeId))];
  const { recipes, failedCount, refetchFailed } = useRecipesByIds(recipeIds);
  const recipesById = new Map<number, Recipe>(recipes.map((recipe) => [recipe.id, recipe]));

  return (
    <div className="planner-board">
      {failedCount > 0 && (
        <p className="planner-board__warning" role="alert">
          Не вдалося завантажити рецептів: {failedCount}.{' '}
          <Button onClick={refetchFailed}>Спробувати ще</Button>
        </p>
      )}

      <div className="planner-board__grid">
        {DAYS.map((day) => {
          const dayEntries = SLOTS.flatMap((slot) =>
            entries.filter((entry) => entry.day === day && entry.slot === slot),
          );
          const calories = dayEntries.reduce((sum, entry) => {
            const recipe = recipesById.get(entry.recipeId);
            return sum + (recipe ? recipe.caloriesPerServing * entry.servings : 0);
          }, 0);

          return (
            <section key={day} className="planner-board__day">
              <h3 className="planner-board__day-title">{DAY_LABELS[day]}</h3>

              {dayEntries.length === 0 ? (
                <p className="planner-board__empty">Нічого не заплановано</p>
              ) : (
                <ul className="planner-board__list">
                  {dayEntries.map((entry) => {
                    const recipe = recipesById.get(entry.recipeId);
                    return (
                      <li key={entry.id} className="planner-board__entry">
                        <span className="planner-board__slot">{SLOT_LABELS[entry.slot]}</span>
                        {recipe ? (
                          <Link className="planner-board__recipe" to={`/recipes/${recipe.id}`}>
                            {recipe.name}
                          </Link>
                        ) : (
                          <span className="planner-board__recipe">Завантаження...</span>
                        )}
                        <span className="planner-board__meta">
                          {entry.servings} порц.
                          {recipe && ` · ${recipe.caloriesPerServing * entry.servings} ккал`}
                        </span>
                        <Button
                          variant="ghost"
                          onClick={() => onRemove(entry.id)}
                          aria-label={`Видалити з плану: ${recipe?.name ?? 'рецепт'}`}
                        >
                          ✕
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              )}

              {calories > 0 && <p className="planner-board__total">Разом: {calories} ккал</p>}
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default PlannerBoard;
