import React from "react";
import { StyleSheet, ScrollView } from "react-native";
import { useTheme } from "../context/ThemeContext";
import ThemeSelector from "../components/settings/ThemeSelector";

export default function SettingsScreen() {
  const { styles: themeStyles } = useTheme();

  return (
    <ScrollView style={[themeStyles.container, styles.container]}>
      <ThemeSelector />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
});
