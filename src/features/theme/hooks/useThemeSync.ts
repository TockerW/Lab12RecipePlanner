import { useEffect } from 'react';
import { useThemeStore } from '../store/themeStore';

/** Effect: синхронізує тему зі store з атрибутом data-theme на <html>. */
export function useThemeSync() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
}
