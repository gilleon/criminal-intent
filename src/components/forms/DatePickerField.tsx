import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

type DatePickerFieldProps = {
  label: string;
  date: Date;
  onPress: () => void;
  formatDate: (date: Date) => string;
  style?: any;
};

export default function DatePickerField({
  label,
  date,
  onPress,
  formatDate,
  style,
}: DatePickerFieldProps) {
  const { colors, styles: themeStyles } = useTheme();

  return (
    <View style={style}>
      <Text style={[themeStyles.text, styles.label]}>{label}</Text>
      <Pressable
        style={[
          styles.dateButton,
          {
            backgroundColor: colors.background,
            borderColor: colors.text + "40",
          },
        ]}
        onPress={onPress}
      >
        <Text
          style={[styles.dateButtonText, { color: colors.text }]}
          numberOfLines={1}
        >
          {formatDate(date)}
        </Text>
        <Ionicons name="calendar" size={20} color={colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 14, fontWeight: "500", marginBottom: 6 },
  dateButton: {
    flexDirection: "row",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    height: 44,
  },
  dateButtonText: { fontSize: 14, flex: 1 },
});
