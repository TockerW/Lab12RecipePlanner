import { useCan } from '@/features/auth/hooks/useRole';
import RecipeFilters from '@/features/recipes/components/RecipeFilters';
import RecipeGrid from '@/features/recipes/components/RecipeGrid';
import { useRecipeSearchParams } from '@/features/recipes/hooks/useRecipeSearchParams';
import { useRecipeTags, useRecipes } from '@/features/recipes/hooks/useRecipeQueries';
import { ButtonLink } from '@/shared/ui/Button';
import PageHeader from '@/shared/ui/PageHeader';
import Pagination from '@/shared/ui/Pagination';
import QueryBoundary from '@/shared/ui/QueryBoundary';
import './RecipesPage.scss';

function RecipesPage() {
  // Query params: q, tag, sort, page (URL — єдине джерело правди).
  const { params, setQuery, setTag, setSort, setPage } = useRecipeSearchParams();
  // Server state: TanStack Query.
  const recipes = useRecipes(params);
  const tags = useRecipeTags();
  const canCreate = useCan('recipe:create');

  const total = recipes.data?.total ?? 0;
  const totalPages = Math.ceil(total / params.pageSize);
  const hasFilters = Boolean(params.q || params.tag);

  return (
    <section className="recipes-page">
      <PageHeader
        title="Рецепти"
        subtitle={recipes.data ? `Знайдено: ${total}` : undefined}
        actions={
          canCreate ? (
            <ButtonLink variant="primary" to="/recipes/new">
              + Новий рецепт
            </ButtonLink>
          ) : undefined
        }
      />

      <RecipeFilters
        q={params.q}
        tag={params.tag}
        sort={params.sort}
        tags={tags.data ?? []}
        onQueryChange={setQuery}
        onTagChange={setTag}
        onSortChange={setSort}
      />

      <QueryBoundary
        isPending={recipes.isPending}
        isError={recipes.isError}
        error={recipes.error}
        onRetry={() => void recipes.refetch()}
        isEmpty={recipes.data?.recipes.length === 0}
        emptyTitle={hasFilters ? 'За вашим запитом нічого не знайдено.' : 'Рецептів поки немає.'}
        emptyHint={hasFilters ? 'Змініть пошуковий запит або тег.' : undefined}
      >
        {recipes.data && (
          <RecipeGrid recipes={recipes.data.recipes} dimmed={recipes.isPlaceholderData} />
        )}
      </QueryBoundary>

      {totalPages > 1 && <Pagination page={params.page} totalPages={totalPages} onChange={setPage} />}
    </section>
  );
}

export default RecipesPage;
