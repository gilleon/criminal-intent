import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

type ThemeType = "light" | "dark" | "blue" | "green" | "sepia" | "purple";

interface ThemeOptionProps {
  themeKey: ThemeType;
  displayName: string;
  description: string;
  isSelected: boolean;
  onSelect: (theme: ThemeType) => void;
}

export default function ThemeOption({
  themeKey,
  displayName,
  description,
  isSelected,
  onSelect,
}: ThemeOptionProps) {
  const { themes } = useTheme();
  const colors = themes[themeKey];

  return (
    <Pressable
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          borderColor: isSelected ? colors.primary : colors.text + "20",
          borderWidth: isSelected ? 2 : 1,
        },
      ]}
      onPress={() => onSelect(themeKey)}
    >
      <View style={styles.preview}>
        <View style={[styles.swatch, { backgroundColor: colors.primary }]} />
        <View style={[styles.swatch, { backgroundColor: colors.secondary }]} />
        <View style={[styles.swatch, { backgroundColor: colors.text }]} />
      </View>

      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text }]}>{displayName}</Text>
        <Text style={[styles.description, { color: colors.text + "80" }]}>
          {description}
        </Text>
      </View>

      {isSelected && (
        <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  preview: {
    flexDirection: "row",
    marginRight: 12,
    gap: 4,
  },
  swatch: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "500",
  },
  description: {
    fontSize: 12,
    marginTop: 2,
  },
});
