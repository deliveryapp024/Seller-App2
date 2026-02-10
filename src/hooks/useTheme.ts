import { useThemeStore } from '../store/themeStore';
import { Colors } from '../constants/colors';

export const useTheme = () => {
    const { isDarkMode, toggleTheme, setDarkMode } = useThemeStore();

    return {
        isDarkMode,
        toggleTheme,
        setDarkMode,
        colors: isDarkMode ? Colors.dark : Colors.light,
    };
};
