import { Navigate, Route, Routes } from 'react-router';
import FavoritesPage from '@/pages/FavoritesPage';
import LoginPage from '@/pages/LoginPage';
import NotFoundPage from '@/pages/NotFoundPage';
import PlannerPage from '@/pages/PlannerPage';
import RecipeDetailsPage from '@/pages/RecipeDetailsPage';
import RecipeFormPage from '@/pages/RecipeFormPage';
import RecipesPage from '@/pages/RecipesPage';
import AppLayout from '../layouts/AppLayout';
import RequireAuth from './RequireAuth';
import RequirePermission from './RequirePermission';

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/recipes" replace />} />

        {/* Публічні маршрути */}
        <Route path="recipes" element={<RecipesPage />} />
        <Route path="recipes/:recipeId" element={<RecipeDetailsPage />} />
        <Route path="login" element={<LoginPage />} />

        {/* Лише для авторизованих */}
        <Route element={<RequireAuth />}>
          <Route path="favorites" element={<FavoritesPage />} />
          <Route path="planner" element={<PlannerPage />} />
        </Route>

        {/* Рольовий доступ */}
        <Route element={<RequirePermission permission="recipe:create" />}>
          <Route path="recipes/new" element={<RecipeFormPage mode="create" />} />
        </Route>
        <Route element={<RequirePermission permission="recipe:update" />}>
          <Route path="recipes/:recipeId/edit" element={<RecipeFormPage mode="edit" />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
