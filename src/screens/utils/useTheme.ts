import { useThemeStore } from '../store/theme.store';
import { getColors, COLORS as BASE_COLORS, SHADOWS as BASE_SHADOWS } from './theme';

export const useTheme = () => {
  const { isDarkMode } = useThemeStore();
  const colors = getColors(isDarkMode);
  
  // Adjust shadows for dark mode
  const shadows = {
    ...BASE_SHADOWS,
    small: {
      ...BASE_SHADOWS.small,
      shadowColor: isDarkMode ? "#000" : "#000",
      shadowOpacity: isDarkMode ? 0.3 : 0.08,
    },
    medium: {
      ...BASE_SHADOWS.medium,
      shadowColor: isDarkMode ? "#000" : "#000",
      shadowOpacity: isDarkMode ? 0.4 : 0.12,
    },
    large: {
      ...BASE_SHADOWS.large,
      shadowColor: isDarkMode ? "#000" : "#000",
      shadowOpacity: isDarkMode ? 0.5 : 0.15,
    },
    card: {
      ...BASE_SHADOWS.card,
      shadowColor: isDarkMode ? colors.primary : colors.primary,
      shadowOpacity: isDarkMode ? 0.2 : 0.1,
    },
  };

  return {
    colors,
    isDarkMode,
    shadows,
  };
};
