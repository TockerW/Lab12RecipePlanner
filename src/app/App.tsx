import { useThemeSync } from '@/features/theme/hooks/useThemeSync';
import AppRoutes from './router/AppRoutes';

function App() {
  useThemeSync();
  return <AppRoutes />;
}

export default App;
