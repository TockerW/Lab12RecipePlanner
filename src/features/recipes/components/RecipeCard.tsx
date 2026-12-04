import { Link } from 'react-router';
import { useRequirePermission } from '@/features/auth/hooks/useRequirePermission';
import FavoriteButton from '@/features/favorites/components/FavoriteButton';
import { formatMinutes } from '@/shared/lib/format';
import { useUiStore } from '@/shared/store/uiStore';
import { Button } from '@/shared/ui/Button';
import Badge from '@/shared/ui/Badge';
import type { Recipe } from '../model/types';
import './RecipeCard.scss';

const DIFFICULTY_LABELS = { Easy: 'Легко', Medium: 'Середньо', Hard: 'Складно' } as const;

function RecipeCard({ recipe }: { recipe: Recipe }) {
  const requirePermission = useRequirePermission();
  const openPlanDialog = useUiStore((state) => state.openPlanDialog);

  const handleAddToPlan = () => {
    if (requirePermission('planner:manage')) openPlanDialog(recipe.id);
  };

  return (
    <article className="recipe-card">
      <Link className="recipe-card__image-link" to={`/recipes/${recipe.id}`} tabIndex={-1} aria-hidden="true">
        {recipe.imageUrl ? (
          <img className="recipe-card__image" src={recipe.imageUrl} alt="" loading="lazy" />
        ) : (
          <span className="recipe-card__image recipe-card__image--placeholder">Без фото</span>
        )}
      </Link>

      <div className="recipe-card__body">
        <h3 className="recipe-card__title">
          <Link className="recipe-card__link" to={`/recipes/${recipe.id}`}>
            {recipe.name}
          </Link>
        </h3>

        <div className="recipe-card__badges">
          <Badge>{recipe.cuisine}</Badge>
          <Badge tone={recipe.difficulty === 'Easy' ? 'accent' : 'warning'}>
            {DIFFICULTY_LABELS[recipe.difficulty]}
          </Badge>
        </div>

        <p className="recipe-card__meta">
          ⏱ {formatMinutes(recipe.totalTimeMinutes)} · {recipe.caloriesPerServing} ккал/порція
          {recipe.rating > 0 && ` · ★ ${recipe.rating.toFixed(1)}`}
        </p>

        <div className="recipe-card__actions">
          <FavoriteButton recipeId={recipe.id} recipeName={recipe.name} />
          <Button onClick={handleAddToPlan}>+ У план</Button>
        </div>
      </div>
    </article>
  );
}

export default RecipeCard;
