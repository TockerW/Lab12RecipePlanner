import { Link, useNavigate, useParams } from 'react-router';
import RecipeForm from '@/features/recipes/components/RecipeForm';
import { useRecipe } from '@/features/recipes/hooks/useRecipeQueries';
import { useCreateRecipe, useUpdateRecipe } from '@/features/recipes/hooks/useRecipeMutations';
import PageHeader from '@/shared/ui/PageHeader';
import QueryBoundary from '@/shared/ui/QueryBoundary';
import './RecipeFormPage.scss';

function CreateRecipeView() {
  const navigate = useNavigate();
  const createRecipe = useCreateRecipe();

  return (
    <RecipeForm
      mode="create"
      isPending={createRecipe.isPending}
      error={createRecipe.error}
      onSubmit={(input) =>
        createRecipe.mutate(input, {
          onSuccess: (recipe) => navigate(`/recipes/${recipe.id}`),
        })
      }
      onCancel={() => navigate('/recipes')}
    />
  );
}

function EditRecipeView({ recipeId }: { recipeId: number }) {
  const navigate = useNavigate();
  const recipe = useRecipe(recipeId);
  const updateRecipe = useUpdateRecipe();

  return (
    <QueryBoundary
      isPending={recipe.isPending}
      isError={recipe.isError}
      error={recipe.error}
      onRetry={() => void recipe.refetch()}
    >
      {recipe.data && (
        <RecipeForm
          mode="edit"
          recipe={recipe.data}
          isPending={updateRecipe.isPending}
          error={updateRecipe.error}
          onSubmit={(input) =>
            updateRecipe.mutate(
              { id: recipeId, input },
              { onSuccess: () => navigate(`/recipes/${recipeId}`) },
            )
          }
          onCancel={() => navigate(`/recipes/${recipeId}`)}
        />
      )}
    </QueryBoundary>
  );
}

/** Одна сторінка для створення (/recipes/new) та редагування (/recipes/:recipeId/edit). */
function RecipeFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { recipeId } = useParams();
  const id = Number(recipeId);

  return (
    <section className="recipe-form-page">
      <Link to={mode === 'edit' && Number.isInteger(id) ? `/recipes/${id}` : '/recipes'}>
        ← Назад
      </Link>
      <PageHeader title={mode === 'create' ? 'Новий рецепт' : 'Редагування рецепта'} />
      {mode === 'create' ? <CreateRecipeView /> : <EditRecipeView recipeId={id} />}
    </section>
  );
}

export default RecipeFormPage;
