import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";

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

export default function SettingsScreen() {
  const { theme, themes, setTheme, styles: themeStyles } = useTheme();

  const handleThemeSelect = (selectedTheme: ThemeType) => {
    setTheme(selectedTheme);
  };

  return (
    <ScrollView style={[themeStyles.container, styles.container]}>
      <Text style={[themeStyles.title, styles.sectionTitle]}>
        Theme Settings
      </Text>

      <Text style={[themeStyles.text, styles.sectionDescription]}>
        Choose your preferred theme. Your selection will be saved automatically.
      </Text>

      <View style={styles.themeGrid}>
        {(Object.keys(themes) as ThemeType[]).map((themeKey) => {
          const themeColors = themes[themeKey];
          const isSelected = theme === themeKey;

          return (
            <Pressable
              key={themeKey}
              style={[
                styles.themeOption,
                {
                  backgroundColor: themeColors.background,
                  borderColor: isSelected
                    ? themeColors.primary
                    : themeColors.text + "20",
                  borderWidth: isSelected ? 3 : 1,
                },
              ]}
              onPress={() => handleThemeSelect(themeKey)}
            >
              <View style={styles.themePreview}>
                <View
                  style={[
                    styles.colorSwatch,
                    styles.primarySwatch,
                    { backgroundColor: themeColors.primary },
                  ]}
                />
                <View
                  style={[
                    styles.colorSwatch,
                    styles.secondarySwatch,
                    { backgroundColor: themeColors.secondary },
                  ]}
                />
                <View
                  style={[
                    styles.colorSwatch,
                    styles.backgroundSwatch,
                    { backgroundColor: themeColors.background },
                  ]}
                />
              </View>

              <View style={styles.themeInfo}>
                <Text style={[styles.themeName, { color: themeColors.text }]}>
                  {themeDisplayNames[themeKey]}
                </Text>
                <Text
                  style={[
                    styles.themeDescription,
                    { color: themeColors.text + "80" },
                  ]}
                >
                  {themeDescriptions[themeKey]}
                </Text>
              </View>

              {isSelected && (
                <View style={styles.selectedIndicator}>
                  <Ionicons
                    name="checkmark-circle"
                    size={24}
                    color={themeColors.primary}
                  />
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  loadingContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    textAlign: "center",
    fontSize: 16,
  },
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
  themeOption: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  themePreview: {
    flexDirection: "row",
    marginBottom: 12,
    gap: 8,
  },
  colorSwatch: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#00000020",
  },
  primarySwatch: {},
  secondarySwatch: {},
  backgroundSwatch: {},
  themeInfo: {
    flex: 1,
  },
  themeName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  themeDescription: {
    fontSize: 14,
  },
  selectedIndicator: {
    position: "absolute",
    top: 12,
    right: 12,
  },
});
