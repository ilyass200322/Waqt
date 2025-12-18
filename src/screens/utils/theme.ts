// Base colors that remain consistent
export const BASE_COLORS = {
    primary: '#2D8659', // Vibrant Green
    primaryLight: '#4A7C59',
    primaryDark: '#1F5D3F',
    secondary: '#C4D7D1',
    accent: '#D4AF37', // Gold-ish for spiritual touch
    accentLight: '#E8C547',
    error: '#FF3B30',
    errorLight: '#FF6B60',
    success: '#34C759',
    successLight: '#5CD879',
    warning: '#FF9500',
};

// Light mode colors
const lightColors = {
    primary: BASE_COLORS.primary,
    primaryLight: BASE_COLORS.primaryLight,
    primaryDark: BASE_COLORS.primaryDark,
    secondary: BASE_COLORS.secondary,
    background: '#F5F9F7', // Soft off-white with green tint
    surface: '#FFFFFF',
    surfaceElevated: '#FAFAFA',
    text: '#1C1C1E',
    textSecondary: '#6C6C70',
    textTertiary: '#9B9BA3',
    accent: BASE_COLORS.accent,
    accentLight: BASE_COLORS.accentLight,
    error: BASE_COLORS.error,
    errorLight: BASE_COLORS.errorLight,
    success: BASE_COLORS.success,
    successLight: BASE_COLORS.successLight,
    warning: BASE_COLORS.warning,
    border: '#E5E5EA',
    borderLight: '#F0F0F0',
    overlay: 'rgba(0, 0, 0, 0.4)',
    gradientStart: BASE_COLORS.primary,
    gradientEnd: BASE_COLORS.primaryDark,
};

// Dark mode colors
const darkColors = {
    primary: BASE_COLORS.primary,
    primaryLight: '#5A9C79', // Lighter green for dark mode
    primaryDark: BASE_COLORS.primaryDark,
    secondary: BASE_COLORS.secondary,
    background: '#0F1417', // Deep dark
    surface: '#1A1F24', // Dark surface
    surfaceElevated: '#232930', // Elevated dark surface
    text: '#FFFFFF',
    textSecondary: '#A8B2BA',
    textTertiary: '#6E7883',
    accent: BASE_COLORS.accent,
    accentLight: BASE_COLORS.accentLight,
    error: '#FF6B6B',
    errorLight: '#FF8E8E',
    success: '#51CF66',
    successLight: '#69DB7C',
    warning: '#FFA94D',
    border: '#2D3439',
    borderLight: '#252A2F',
    overlay: 'rgba(0, 0, 0, 0.7)',
    gradientStart: BASE_COLORS.primary,
    gradientEnd: BASE_COLORS.primaryDark,
};

// Export function to get colors based on theme
export const getColors = (isDark: boolean) => isDark ? darkColors : lightColors;

// Default export for backward compatibility (light mode)
export const COLORS = lightColors;

export const SPACING = {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
};

export const FONTS = {
    regular: 'System',
    medium: 'System',
    bold: 'System',
    sizes: {
        xs: 12,
        sm: 14,
        md: 16,
        lg: 18,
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

export const SHADOWS = {
    small: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.08,
        shadowRadius: 2,
        elevation: 2,
    },
    medium: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.12,
        shadowRadius: 4,
        elevation: 4,
    },
    large: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 8,
    },
    card: {
        shadowColor: '#2D8659',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 4,
    }
};

export const BORDER_RADIUS = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    full: 9999,
};

export const ANIMATIONS = {
    fast: 150,
    normal: 250,
    slow: 350,
};
