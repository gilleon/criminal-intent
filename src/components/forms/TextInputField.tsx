import React from "react";
import { TextInput, StyleSheet } from "react-native";
import { useTheme } from "../../context/ThemeContext";
import FormField from "./FormField";

type TextInputFieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
  style?: any;
};

export default function TextInputField({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  style,
}: TextInputFieldProps) {
  const { colors } = useTheme();

  return (
    <FormField label={label}>
      <TextInput
        style={[
          styles.input,
          multiline && styles.multilineInput,
          { borderColor: colors.text + "40", color: colors.text },
          style,
        ]}
        placeholder={placeholder}
        placeholderTextColor={colors.text + "80"}
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        textAlignVertical={multiline ? "top" : "center"}
      />
    </FormField>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
  },
  multilineInput: {
    height: 80,
    paddingTop: 10,
  },
});
