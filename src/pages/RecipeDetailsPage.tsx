import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useCan } from '@/features/auth/hooks/useRole';
import { useRequirePermission } from '@/features/auth/hooks/useRequirePermission';
import FavoriteButton from '@/features/favorites/components/FavoriteButton';
import { useFavoritesStore } from '@/features/favorites/store/favoritesStore';
import { usePlannerStore } from '@/features/planner/store/plannerStore';
import { useRecipe } from '@/features/recipes/hooks/useRecipeQueries';
import { useDeleteRecipe } from '@/features/recipes/hooks/useRecipeMutations';
import AuthorBadge from '@/features/users/components/AuthorBadge';
import { getErrorMessage } from '@/shared/api/errors';
import { formatMinutes } from '@/shared/lib/format';
import { useUiStore } from '@/shared/store/uiStore';
import Badge from '@/shared/ui/Badge';
import { Button, ButtonLink } from '@/shared/ui/Button';
import ConfirmDialog from '@/shared/ui/ConfirmDialog';
import QueryBoundary from '@/shared/ui/QueryBoundary';
import './RecipeDetailsPage.scss';

function RecipeDetailsContent({ recipeId }: { recipeId: number }) {
  const recipe = useRecipe(recipeId);
  const deleteRecipe = useDeleteRecipe();
  const requirePermission = useRequirePermission();
  const openPlanDialog = useUiStore((state) => state.openPlanDialog);
  const canUpdate = useCan('recipe:update');
  const canDelete = useCan('recipe:delete');
  const navigate = useNavigate();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleAddToPlan = () => {
    if (requirePermission('planner:manage')) openPlanDialog(recipeId);
  };

  const handleDelete = () => {
    deleteRecipe.mutate(recipeId, {
      onSuccess: () => {
        // Прибираємо видалений рецепт з обраного та планів (client-owned state).
        useFavoritesStore.getState().purgeRecipe(recipeId);
        usePlannerStore.getState().purgeRecipe(recipeId);
        navigate('/recipes', { replace: true });
      },
    });
  };

  return (
    <QueryBoundary
      isPending={recipe.isPending}
      isError={recipe.isError}
      error={recipe.error}
      onRetry={() => void recipe.refetch()}
    >
      {recipe.data && (
        <article className="recipe-details">
          <div className="recipe-details__hero">
            {recipe.data.imageUrl ? (
              <img className="recipe-details__image" src={recipe.data.imageUrl} alt={recipe.data.name} />
            ) : (
              <div className="recipe-details__image recipe-details__image--placeholder">Без фото</div>
            )}

            <div className="recipe-details__summary">
              <h1 className="recipe-details__title">{recipe.data.name}</h1>

              <div className="recipe-details__badges">
                <Badge>{recipe.data.cuisine}</Badge>
                <Badge tone={recipe.data.difficulty === 'Easy' ? 'accent' : 'warning'}>
                  {recipe.data.difficulty}
                </Badge>
                {recipe.data.tags.map((tag) => (
                  <Link key={tag} className="recipe-details__tag" to={`/recipes?tag=${encodeURIComponent(tag)}`}>
                    #{tag}
                  </Link>
                ))}
              </div>

              <dl className="recipe-details__facts">
                <dt>Підготовка</dt>
                <dd>{formatMinutes(recipe.data.prepTimeMinutes)}</dd>
                <dt>Приготування</dt>
                <dd>{formatMinutes(recipe.data.cookTimeMinutes)}</dd>
                <dt>Порцій</dt>
                <dd>{recipe.data.servings}</dd>
                <dt>Калорійність</dt>
                <dd>{recipe.data.caloriesPerServing} ккал/порція</dd>
                {recipe.data.rating > 0 && (
                  <>
                    <dt>Рейтинг</dt>
                    <dd>
                      ★ {recipe.data.rating.toFixed(1)} ({recipe.data.reviewCount})
                    </dd>
                  </>
                )}
              </dl>

              <AuthorBadge authorId={recipe.data.authorId} />

              <div className="recipe-details__actions">
                <FavoriteButton recipeId={recipe.data.id} recipeName={recipe.data.name} />
                <Button onClick={handleAddToPlan}>+ У план</Button>
                {canUpdate && (
                  <ButtonLink to={`/recipes/${recipe.data.id}/edit`}>Редагувати</ButtonLink>
                )}
                {canDelete && (
                  <Button variant="danger" onClick={() => setIsConfirmOpen(true)}>
                    Видалити
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="recipe-details__columns">
            <section>
              <h2 className="recipe-details__heading">Інгредієнти</h2>
              <ul className="recipe-details__list">
                {recipe.data.ingredients.map((item, index) => (
                  <li key={`${item}-${index}`}>{item}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="recipe-details__heading">Приготування</h2>
              <ol className="recipe-details__list">
                {recipe.data.instructions.map((step, index) => (
                  <li key={`${step}-${index}`}>{step}</li>
                ))}
              </ol>
            </section>
          </div>

          <ConfirmDialog
            open={isConfirmOpen}
            title="Видалити рецепт?"
            message={`Рецепт «${recipe.data.name}» буде видалено з каталогу, обраного та планів.`}
            confirmLabel="Так, видалити"
            isPending={deleteRecipe.isPending}
            error={deleteRecipe.isError ? getErrorMessage(deleteRecipe.error) : null}
            onConfirm={handleDelete}
            onClose={() => {
              setIsConfirmOpen(false);
              deleteRecipe.reset();
            }}
          />
        </article>
      )}
    </QueryBoundary>
  );
}

function RecipeDetailsPage() {
  // Route param: /recipes/:recipeId
  const { recipeId } = useParams();
  const id = Number(recipeId);
  const isValidId = Number.isInteger(id) && id >= 1;

  return (
    <section className="recipe-details-page">
      <Link className="recipe-details-page__back" to="/recipes">
        ← До каталогу
      </Link>
      {isValidId ? (
        <RecipeDetailsContent recipeId={id} />
      ) : (
        <QueryBoundary
          isPending={false}
          isError
          error={new Error('Некоректний ідентифікатор рецепта.')}
          onRetry={() => undefined}
        >
          {null}
        </QueryBoundary>
      )}
    </section>
  );
}

export default RecipeDetailsPage;
