import type { Recipe } from '../model/types';
import RecipeCard from './RecipeCard';
import './RecipeGrid.scss';

function RecipeGrid({ recipes, dimmed = false }: { recipes: Recipe[]; dimmed?: boolean }) {
  return (
    <div className={`recipe-grid${dimmed ? ' recipe-grid--dimmed' : ''}`}>
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}

export default RecipeGrid;
