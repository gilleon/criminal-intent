import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { Crime } from "../hooks/useCrimeForm";
import { formatDate } from "../utils/dateUtils";

interface CrimeListItemProps {
  crime: Crime;
  onPress: (crimeId: string) => void;
}

export const CrimeListItem: React.FC<CrimeListItemProps> = ({
  crime,
  onPress,
}) => {
  const { colors, theme, styles: themeStyles } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.background,
          borderLeftColor: crime.solved ? colors.primary : colors.secondary,
          opacity: pressed ? 0.7 : 1,
          shadowColor: theme === "dark" ? colors.text : "black",
          borderWidth: theme === "dark" ? 1 : 0,
        },
      ]}
      onPress={() => onPress(crime.id)}
    >
      <View style={styles.content}>
        <Text style={[themeStyles.text, styles.title]} numberOfLines={1}>
          {crime.title}
        </Text>
        <Text style={[themeStyles.text, styles.date]}>
          {formatDate(crime.date)}
        </Text>
      </View>

      {crime.solved && (
        <View style={[styles.badge, { backgroundColor: colors.text + "10" }]}>
          <MaterialCommunityIcons
            name="handcuffs"
            size={24}
            color={colors.primary}
          />
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    fontWeight: "600",
    fontSize: 16,
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    opacity: 0.6,
  },
  badge: {
    marginLeft: 16,
    padding: 8,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
});
