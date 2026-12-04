import { useFavorites } from '@/features/favorites/hooks/useFavorites';
import RecipeGrid from '@/features/recipes/components/RecipeGrid';
import { useRecipesByIds } from '@/features/recipes/hooks/useRecipeQueries';
import { Button, ButtonLink } from '@/shared/ui/Button';
import EmptyState from '@/shared/ui/EmptyState';
import PageHeader from '@/shared/ui/PageHeader';
import QueryBoundary from '@/shared/ui/QueryBoundary';
import './FavoritesPage.scss';

function FavoritesList({ ids }: { ids: number[] }) {
  // Client-owned id (Zustand) + server state за цими id (TanStack Query).
  const { recipes, isPending, failedCount, refetchFailed } = useRecipesByIds(ids);

  return (
    <>
      {failedCount > 0 && (
        <p className="favorites-page__warning" role="alert">
          Не вдалося завантажити рецептів: {failedCount}.{' '}
          <Button onClick={refetchFailed}>Спробувати ще</Button>
        </p>
      )}
      <QueryBoundary
        isPending={isPending}
        isError={false}
        error={null}
        onRetry={refetchFailed}
        isEmpty={recipes.length === 0}
        emptyTitle="Не вдалося показати обрані рецепти."
      >
        <RecipeGrid recipes={recipes} />
      </QueryBoundary>
    </>
  );
}

function FavoritesPage() {
  const { favoriteIds } = useFavorites();

  return (
    <section className="favorites-page">
      <PageHeader title="Обране" subtitle={`Збережено рецептів: ${favoriteIds.length}`} />

      {favoriteIds.length === 0 ? (
        <EmptyState
          title="В обраному поки порожньо."
          hint="Додавайте рецепти кнопкою «В обране» в каталозі."
          action={<ButtonLink variant="primary" to="/recipes">До каталогу</ButtonLink>}
        />
      ) : (
        <FavoritesList ids={favoriteIds} />
      )}
    </section>
  );
}

export default FavoritesPage;
