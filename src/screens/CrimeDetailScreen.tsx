import React from "react";
import {
  View,
  StyleSheet,
  Pressable,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";

// Import form components
import TextInputField from "../components/forms/TextInputField";
import DatePickerField from "../components/forms/DatePickerField";
import CheckboxField from "../components/forms/CheckboxField";
import ImagePickerField from "../components/forms/ImagePickerField";

// Import custom hook
import { useCrimeForm } from "../hooks/useCrimeForm";

export default function CrimeDetailScreen() {
  const router = useRouter();
  const { styles: themeStyles } = useTheme();

  // Use the custom hook
  const {
    formData,
    showDatePicker,
    isSaving,
    updateFormData,
    onDateChange,
    pickImage,
    saveCrime,
    formatDate,
  } = useCrimeForm({
    onSaveSuccess: () => router.back(),
    onSaveError: (error) => console.error("Save error:", error),
  });

  const handleSave = async () => {
    await saveCrime();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.flex}
    >
      <ScrollView style={[themeStyles.container, styles.container]}>
        <TextInputField
          label="Title"
          value={formData.title}
          onChangeText={(value) => updateFormData("title", value)}
          placeholder="Enter crime title"
        />

        <View style={styles.rowContainer}>
          <DatePickerField
            label="Date"
            date={formData.date}
            onPress={() => updateFormData("date", formData.date)}
            formatDate={formatDate}
            style={styles.datePickerContainer}
          />

          <CheckboxField
            label="Status"
            value={formData.solved}
            onToggle={() => updateFormData("solved", !formData.solved)}
            checkboxLabel="Solved"
            style={styles.solvedContainer}
          />
        </View>

        <TextInputField
          label="Details"
          value={formData.details}
          onChangeText={(value) => updateFormData("details", value)}
          placeholder="Describe what happened..."
          multiline
        />

        <ImagePickerField
          label="Evidence Photo"
          imageUri={formData.image}
          onPickImage={pickImage}
        />

        <Pressable
          style={[themeStyles.button, styles.saveButton]}
          onPress={handleSave}
          disabled={isSaving}
        >
          <Text style={[themeStyles.buttonText, { color: "#fff" }]}>
            {isSaving ? "SAVING..." : "SAVE"}
          </Text>
        </Pressable>

        {showDatePicker && (
          <DateTimePicker
            value={formData.date}
            mode="date"
            display="default"
            onChange={onDateChange}
          />
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { paddingVertical: 12, paddingHorizontal: 16 },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  datePickerContainer: { flex: 3, marginRight: 8 },
  solvedContainer: { flex: 2 },
  saveButton: { marginTop: 16, marginBottom: 24 },
});
