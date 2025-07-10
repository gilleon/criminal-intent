import { useState, useCallback, useEffect } from "react";
import { Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Crypto from "expo-crypto";

export type Crime = {
  id: string;
  title: string;
  details: string;
  date: string;
  solved: boolean;
  image: string | null;
  createdAt: string;
  updatedAt?: string;
};

type FormData = {
  title: string;
  details: string;
  date: Date;
  solved: boolean;
  image: string | null;
};

type UseCrimeFormOptions = {
  crimeId?: string;
  onSaveSuccess?: () => void;
  onSaveError?: (error: Error) => void;
  onLoadError?: (error: Error) => void;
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
  const [isLoading, setIsLoading] = useState(false);

  // Load crime data by UUID when crimeId is provided
  useEffect(() => {
    if (options.crimeId) {
      loadCrimeById(options.crimeId);
    }
  }, [options.crimeId]);

  // Load crime data from AsyncStorage using UUID
  const loadCrimeById = useCallback(
    async (crimeId: string) => {
      try {
        setIsLoading(true);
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
          } else {
            throw new Error(`Crime with ID ${crimeId} not found`);
          }
        } else {
          throw new Error("No crimes data found");
        }
      } catch {
        const errorMessage = "Failed to load crime details";
        Alert.alert("Error", errorMessage);
        options.onLoadError?.(new Error(errorMessage));
      } finally {
        setIsLoading(false);
      }
    },
    [options]
  );

  const updateFormData = useCallback(
    <K extends keyof FormData>(field: K, value: FormData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const formatDate = useCallback(
    (date: Date) =>
      date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    []
  );

  const openDatePicker = useCallback(() => setShowDatePicker(true), []);

  const onDateChange = useCallback(
    (_: any, selectedDate?: Date) => {
      setShowDatePicker(false);
      if (selectedDate) {
        updateFormData("date", selectedDate);
      }
    },
    [updateFormData]
  );

  const pickImage = useCallback(async () => {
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
    } catch {
      Alert.alert("Error", "Failed to pick image. Please try again.");
    }
  }, [updateFormData]);

  const validateForm = useCallback((): boolean => {
    if (!formData.title.trim()) {
      Alert.alert("Missing Information", "Please enter a title for the crime.");
      return false;
    }
    return true;
  }, [formData.title]);

  // Generate UUID for new crimes
  const generateCrimeId = useCallback(async (): Promise<string> => {
    return await Crypto.randomUUID();
  }, []);

  const saveCrime = useCallback(async (): Promise<boolean> => {
    if (!validateForm()) {
      return false;
    }

    try {
      setIsSaving(true);

      const crimesJson = await AsyncStorage.getItem("crimes");
      const crimes: Crime[] = crimesJson ? JSON.parse(crimesJson) : [];
      const now = new Date().toISOString();

      if (options.crimeId) {
        // Update existing crime
        const crimeIndex = crimes.findIndex((c) => c.id === options.crimeId);
        if (crimeIndex !== -1) {
          crimes[crimeIndex] = {
            ...crimes[crimeIndex],
            title: formData.title,
            details: formData.details,
            date: formData.date.toISOString(),
            solved: formData.solved,
            image: formData.image,
            updatedAt: now,
          };
        } else {
          throw new Error("Crime not found for update");
        }
      } else {
        // Create new crime with UUID
        const crimeId = await generateCrimeId();
        const newCrime: Crime = {
          id: crimeId,
          title: formData.title,
          details: formData.details,
          date: formData.date.toISOString(),
          solved: formData.solved,
          image: formData.image,
          createdAt: now,
          updatedAt: now,
        };
        crimes.push(newCrime);
      }

      await AsyncStorage.setItem("crimes", JSON.stringify(crimes));

      Alert.alert(
        "Success",
        `Crime report ${options.crimeId ? "updated" : "saved"} successfully`,
        [
          {
            text: "OK",
            onPress: () => options.onSaveSuccess?.(),
          },
        ]
      );

      return true;
    } catch {
      const errorMessage = `Failed to ${
        options.crimeId ? "update" : "save"
      } crime report. Please try again.`;
      Alert.alert("Error", errorMessage);
      options.onSaveError?.(new Error(errorMessage));
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [formData, validateForm, options, generateCrimeId]);

  return {
    // State
    formData,
    showDatePicker,
    isSaving,
    isLoading,

    // Actions
    updateFormData,
    openDatePicker,
    onDateChange,
    pickImage,
    saveCrime,
    formatDate,
  };
};
