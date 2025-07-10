import React from "react";
import {
  View,
  StyleSheet,
  Pressable,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter, useLocalSearchParams } from "expo-router";

import TextInputField from "../components/forms/TextInputField";
import DatePickerField from "../components/forms/DatePickerField";
import CheckboxField from "../components/forms/CheckboxField";
import ImagePickerField from "../components/forms/ImagePickerField";

import { useCrimeForm } from "../hooks/useCrimeForm";

export default function CrimeDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { colors, styles: themeStyles } = useTheme();

  const crimeId = params.id as string | undefined;
  const isEditMode = params.mode === "edit" && crimeId;

  const {
    formData,
    showDatePicker,
    isSaving,
    isLoading,
    updateFormData,
    onDateChange,
    pickImage,
    saveCrime,
    formatDate,
    openDatePicker,
  } = useCrimeForm({
    crimeId: isEditMode ? crimeId : undefined,
    onSaveSuccess: () => router.back(),
    onLoadError: () => router.back(),
  });

  if (isLoading) {
    return (
      <View style={[themeStyles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[themeStyles.text, styles.loadingText]}>
          Loading crime details...
        </Text>
      </View>
    );
  }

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
            onPress={openDatePicker}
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
          onPress={saveCrime}
          disabled={isSaving}
        >
          <Text style={[themeStyles.buttonText, styles.saveButtonText]}>
            {isSaving ? "SAVING..." : isEditMode ? "UPDATE" : "SAVE"}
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
  loadingContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  loadingText: {
    marginTop: 16,
    textAlign: "center",
    fontSize: 16,
  },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  datePickerContainer: { flex: 3, marginRight: 8 },
  solvedContainer: { flex: 2 },
  saveButton: { marginTop: 16, marginBottom: 24 },
  saveButtonText: { color: "white" },
});
