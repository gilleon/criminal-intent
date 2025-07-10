import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Define theme types
type ThemeType = "light" | "dark" | "blue" | "green" | "sepia" | "purple";

// Define theme colors
interface ThemeColors {
  background: string;
  text: string;
  primary: string;
  secondary: string;
}

const themes: Record<ThemeType, ThemeColors> = {
  light: {
    background: "#FFFFFF",
    text: "#1A1A1A",
    primary: "#0066CC",
    secondary: "#5D5FEF",
  },
  dark: {
    background: "#1A1A1A",
    text: "#F2F2F2",
    primary: "#4D90FE",
    secondary: "#7B68EE",
  },
  blue: {
    background: "#E8F0FE",
    text: "#0A2463",
    primary: "#3E92CC",
    secondary: "#2D82B7",
  },
  green: {
    background: "#F1F7ED",
    text: "#1E3F20",
    primary: "#4CB944",
    secondary: "#2E8B57",
  },
  sepia: {
    background: "#F9F3DF",
    text: "#5E4B28",
    primary: "#9C6644",
    secondary: "#A47E3B",
  },
  purple: {
    background: "#F3E5F5",
    text: "#4A148C",
    primary: "#9C27B0",
    secondary: "#7B1FA2",
  },
};

// Create theme context
interface ThemeContextType {
  theme: ThemeType;
  colors: ThemeColors;
  setTheme: (theme: ThemeType) => void;
  themes: typeof themes;
  styles: typeof baseStyles;
  isLoading: boolean;
}

const THEME_STORAGE_KEY = "app_theme";

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const baseStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeType>("light");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme && Object.keys(themes).includes(savedTheme)) {
        setThemeState(savedTheme as ThemeType);
      }
    } catch (error) {
      console.error("Failed to load theme:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const setTheme = async (newTheme: ThemeType) => {
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, newTheme);
      setThemeState(newTheme);
    } catch (error) {
      console.error("Failed to save theme:", error);
      setThemeState(newTheme);
    }
  };

  const colors = themes[theme];

  const styles = {
    ...baseStyles,
    container: {
      ...baseStyles.container,
      backgroundColor: colors.background,
    },
    text: {
      ...baseStyles.text,
      color: colors.text,
    },
    title: {
      ...baseStyles.title,
      color: colors.text,
    },
    button: {
      ...baseStyles.button,
      backgroundColor: colors.primary,
    },
    buttonText: {
      ...baseStyles.buttonText,
      color: "#FFFFFF",
    },
  };

  const value = {
    theme,
    colors,
    setTheme,
    themes,
    styles,
    isLoading,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

// Custom hook to use the theme context
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
