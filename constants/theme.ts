const lightPalette = {
  primary: '#002f34',
  secondary: '#23e5db',
  tertiary: '#0066ff',
  background: {
    primary: '#ffffff',
    secondary: '#f8f8f8',
    tertiary: '#9f9f9fff',
    inverse: '#000000',
  },
  // cards, sheets, etc.
  surface: {
    primary: '#ffffff',
    secondary: '#f8f8f8',
    elevated: '#ffffff',
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
  text: {
    primary: '#000000',
    secondary: '#4a4a4a',
    tertiary: '#7f8c8d',
    disabled: '#bdc3c7',
    inverse: '#ffffff',
    link: '#0066fcf',
    red: '#b00000ff'
  },
  border: {
    primary: '#e0e0e0',
    secondary: '#d1d1d6',
    focus: '#23e5db',
    error: '#ff3b30',
  },
  state: {
    success: '#4caf50',
    warning: '#ff9800',
    error: '#ff3b30',
    info: '#2196f3',
  },
  icon: {
    primary: '#000000',
    secondary: '#7f8c8d',
    tertiary: '#bdc3c7',
    inverse: '#ffffff',
  },
};

const darkPalette = {
  primary: '#23e5db',
  secondary: '#002f34',
  tertiary: '#0a84ff',
  background: {
    primary: '#121212',
    secondary: '#1e1e1e',
    tertiary: '#2c2c2c',
    inverse: '#ffffff',
  },
  // cards, sheets, etc.
  surface: {
    primary: '#1e1e1e',
    secondary: '#2c2c2c',
    elevated: '#2c2c2c',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
  text: {
    primary: '#ffffff',
    secondary: '#bdc3c7',
    tertiary: '#95a5a6',
    disabled: '#7f8c8d',
    inverse: '#000000',
    link: '#0a84ff',
    red: '#b00000ff'
  },
  border: {
    primary: '#404040',
    secondary: '#48484a',
    focus: '#23e5db',
    error: '#ff453a',
  },
  state: {
    success: '#66bb6a',
    warning: '#ffa726',
    error: '#ff453a',
    info: '#42a5f5',
  },
  icon: {
    primary: '#ffffff',
    secondary: '#95a5a6',
    tertiary: '#7f8c8d',
    inverse: '#000000',
  },
};

export const colors = {
  light: lightPalette,
  dark: darkPalette,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md1: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const typography = {
  sizes: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,
    elevation: 11,
  }
};

export type ThemeColors = typeof lightPalette;
export interface Theme {
  colorScheme: 'light' | 'dark';
  colors: ThemeColors;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  typography: typeof typography;
  shadows: typeof shadows;
  isDark: boolean;
}
