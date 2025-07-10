import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../../context/ThemeContext";

type FormFieldProps = {
  label: string;
  children: React.ReactNode;
  style?: any;
};

export default function FormField({ label, children, style }: FormFieldProps) {
  const { styles: themeStyles } = useTheme();

  return (
    <View style={[styles.formRow, style]}>
      <Text style={[themeStyles.text, styles.label]}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  formRow: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: "500", marginBottom: 6 },
});
