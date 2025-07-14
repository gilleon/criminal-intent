import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../../context/ThemeContext";
import ThemeOption from "./ThemeOption";

type ThemeType = "light" | "dark" | "blue" | "green" | "sepia" | "purple";

const themeDisplayNames: Record<ThemeType, string> = {
  light: "Light",
  dark: "Dark",
  blue: "Ocean Blue",
  green: "Forest Green",
  sepia: "Vintage Sepia",
  purple: "Royal Purple",
};

const themeDescriptions: Record<ThemeType, string> = {
  light: "Clean and bright",
  dark: "Easy on the eyes",
  blue: "Calm and professional",
  green: "Natural and soothing",
  sepia: "Warm and classic",
  purple: "Rich and elegant",
};

export default function ThemeSelector() {
  const { theme, themes, setTheme, styles: themeStyles } = useTheme();

  const handleThemeSelect = (selectedTheme: ThemeType) => {
    setTheme(selectedTheme);
  };

  return (
    <View>
      <Text style={[themeStyles.title, styles.sectionTitle]}>
        Theme Settings
      </Text>

      <Text style={[themeStyles.text, styles.sectionDescription]}>
        Choose your preferred theme. Your selection will be saved automatically.
      </Text>

      <View style={styles.themeGrid}>
        {(Object.keys(themes) as ThemeType[]).map((themeKey) => (
          <ThemeOption
            key={themeKey}
            themeKey={themeKey}
            displayName={themeDisplayNames[themeKey]}
            description={themeDescriptions[themeKey]}
            isSelected={theme === themeKey}
            onSelect={handleThemeSelect}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    marginBottom: 8,
  },
  sectionDescription: {
    marginBottom: 24,
    opacity: 0.8,
    lineHeight: 20,
  },
  themeGrid: {
    gap: 16,
  },
});