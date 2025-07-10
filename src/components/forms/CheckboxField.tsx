import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

type CheckboxFieldProps = {
  label: string;
  value: boolean;
  onToggle: () => void;
  checkboxLabel: string;
  style?: any;
};

export default function CheckboxField({
  label,
  value,
  onToggle,
  checkboxLabel,
  style,
}: CheckboxFieldProps) {
  const { colors, styles: themeStyles } = useTheme();

  return (
    <View style={style}>
      <Text style={[themeStyles.text, styles.label]}>{label}</Text>
      <Pressable style={styles.checkboxContainer} onPress={onToggle}>
        <View
          style={[
            styles.checkbox,
            { borderColor: colors.text + "80" },
            value && {
              backgroundColor: colors.primary,
              borderColor: colors.primary,
            },
          ]}
        >
          {value && <Ionicons name="checkmark" size={16} color="#fff" />}
        </View>
        <Text style={[themeStyles.text, styles.checkboxLabel]}>
          {checkboxLabel}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 14, fontWeight: "500", marginBottom: 6 },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 44,
    paddingVertical: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderRadius: 4,
    marginRight: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxLabel: { fontSize: 14 },
});
