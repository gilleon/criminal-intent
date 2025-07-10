import { useState } from "react";
import { Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type Crime = {
  id: string;
  title: string;
  details: string;
  date: string;
  solved: boolean;
  image: string | null;
  createdAt: string;
};

type FormData = {
  title: string;
  details: string;
  date: Date;
  solved: boolean;
  image: string | null;
};

type UseCrimeFormOptions = {
  onSaveSuccess?: () => void;
  onSaveError?: (error: Error) => void;
};

export const useCrimeForm = (options: UseCrimeFormOptions = {}) => {
  const [formData, setFormData] = useState<FormData>({
    title: "",
    details: "",
    date: new Date(),
    solved: false,
    image: null,
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const updateFormData = <K extends keyof FormData>(
    field: K,
    value: FormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const openDatePicker = () => setShowDatePicker(true);
  const closeDatePicker = () => setShowDatePicker(false);

  const onDateChange = (_: any, selectedDate?: Date) => {
    closeDatePicker();
    if (selectedDate) {
      updateFormData("date", selectedDate);
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "images",
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        updateFormData("image", result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick image. Please try again.");
    }
  };

  // Form validation
  const validateForm = (): boolean => {
    if (!formData.title.trim()) {
      Alert.alert("Missing Information", "Please enter a title for the crime.");
      return false;
    }
    return true;
  };

  const saveCrime = async (): Promise<boolean> => {
    if (!validateForm()) {
      return false;
    }

    try {
      setIsSaving(true);

      const newCrime: Crime = {
        id: Date.now().toString(),
        title: formData.title,
        details: formData.details,
        date: formData.date.toISOString(),
        solved: formData.solved,
        image: formData.image,
        createdAt: new Date().toISOString(),
      };

      const crimesJson = await AsyncStorage.getItem("crimes");
      const crimes: Crime[] = crimesJson ? JSON.parse(crimesJson) : [];
      crimes.push(newCrime);
      await AsyncStorage.setItem("crimes", JSON.stringify(crimes));

      Alert.alert("Success", "Crime report saved successfully", [
        {
          text: "OK",
          onPress: () => options.onSaveSuccess?.(),
        },
      ]);

      return true;
    } catch (error) {
      const errorMessage = "Failed to save crime report. Please try again.";
      Alert.alert("Error", errorMessage);
      options.onSaveError?.(new Error(errorMessage));
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      details: "",
      date: new Date(),
      solved: false,
      image: null,
    });
  };

  const loadCrime = async (crimeId: string): Promise<boolean> => {
    try {
      const crimesJson = await AsyncStorage.getItem("crimes");
      if (crimesJson) {
        const crimes: Crime[] = JSON.parse(crimesJson);
        const crime = crimes.find((c) => c.id === crimeId);

        if (crime) {
          setFormData({
            title: crime.title,
            details: crime.details,
            date: new Date(crime.date),
            solved: crime.solved,
            image: crime.image,
          });
          return true;
        }
      }
      return false;
    } catch (error) {
      Alert.alert("Error", "Failed to load crime details.");
      return false;
    }
  };

  return {
    // State
    formData,
    showDatePicker,
    isSaving,

    // Actions
    updateFormData,
    openDatePicker,
    closeDatePicker,
    onDateChange,
    pickImage,
    saveCrime,
    resetForm,
    loadCrime,

    // Utilities
    formatDate,
    validateForm,
  };
};
