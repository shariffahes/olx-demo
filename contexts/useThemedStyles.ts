import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from './ThemeContext';

export const useThemedStyles = <T extends StyleSheet.NamedStyles<T>>(
  stylesFn: (theme: ReturnType<typeof useTheme>) => T
): T => {
  const theme = useTheme();

  return useMemo(() => {
    const styles = stylesFn(theme);
    return StyleSheet.create(styles) as T;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme.colorScheme]);
};
