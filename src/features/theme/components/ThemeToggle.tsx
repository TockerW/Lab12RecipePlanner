import { Button } from '@/shared/ui/Button';
import { useThemeStore } from '../store/themeStore';

function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const isDark = theme === 'dark';

  return (
    <Button
      variant="ghost"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
      title={isDark ? 'Світла тема' : 'Темна тема'}
    >
      {isDark ? '☀ Світла' : '☾ Темна'}
    </Button>
  );
}

export default ThemeToggle;
