import { useMemo } from 'react';
import { useTheme } from './ThemeContext';

export const useThemedStyles = <T,>(
  stylesFn: (theme: ReturnType<typeof useTheme>) => T
): T => {
  const theme = useTheme();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => stylesFn(theme), [theme.colorScheme]);
};
