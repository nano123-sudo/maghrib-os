// hooks/useTheme.ts

import { useMemo } from 'react';
import { useColorScheme } from './use-color-scheme';
import { darkTheme, lightTheme } from '../constants/colors';

export function useTheme() {
  const colorScheme = useColorScheme();

  const theme = useMemo(() => {
    return colorScheme === 'dark' ? darkTheme : lightTheme;
  }, [colorScheme]);

  return {
    theme,
    isDark: colorScheme === 'dark',
  };
}
