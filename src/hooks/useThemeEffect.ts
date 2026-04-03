import { useEffect } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';

export const useThemeEffect = () => {
  const theme = useFinanceStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
};
