import React from "react";
import { View, Text, Pressable, Image, StyleSheet, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useTheme } from "../../context/ThemeContext";
import FormField from "./FormField";

type ImagePickerFieldProps = {
  label: string;
  imageUri: string | null;
  onImageSelected: (uri: string | null) => void;
};

export default function ImagePickerField({
  label,
  imageUri,
  onImageSelected,
}: ImagePickerFieldProps) {
  const { colors } = useTheme();

  const pickImage = async () => {
    try {
      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permissionResult.granted === false) {
        Alert.alert(
          "Permission Required",
          "Permission to access camera roll is required to select images."
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        onImageSelected(result.assets[0].uri);
      }
    } catch {
      Alert.alert("Error", "Failed to pick image. Please try again.");
    }
  };

  const removeImage = () => {
    Alert.alert("Remove Image", "Are you sure you want to remove this image?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => onImageSelected(null),
      },
    ]);
  };

  return (
    <FormField label={label}>
      <View>
        <View style={styles.buttonContainer}>
          <Pressable
            style={[styles.photoButton, { backgroundColor: colors.primary }]}
            onPress={pickImage}
          >
            <Ionicons name="image" size={18} color={colors.background} />
            <Text
              style={[styles.photoButtonText, { color: colors.background }]}
            >
              {imageUri ? "Change" : "Select"}
            </Text>
          </Pressable>

          {imageUri && (
            <Pressable
              style={[
                styles.removeButton,
                { backgroundColor: colors.secondary },
              ]}
              onPress={removeImage}
            >
              <Ionicons name="trash" size={16} color={colors.background} />
              <Text
                style={[styles.removeButtonText, { color: colors.background }]}
              >
                Remove
              </Text>
            </Pressable>
          )}
        </View>

        <View style={styles.imageSection}>
          {imageUri ? (
            <View style={styles.imageContainer}>
              <Image source={{ uri: imageUri }} style={styles.crimeImage} />
              <Pressable
                style={[
                  styles.overlayButton,
                  { backgroundColor: colors.primary + "80" },
                ]}
                onPress={pickImage}
              >
                <Ionicons name="image" size={24} color={colors.background} />
              </Pressable>
            </View>
          ) : (
            <Pressable
              style={[
                styles.imagePlaceholder,
                {
                  backgroundColor: colors.text + "20",
                  borderColor: colors.text + "40",
                },
              ]}
              onPress={pickImage}
            >
              <Ionicons
                name="image-outline"
                size={32}
                color={colors.text + "60"}
              />
              <Text
                style={[styles.placeholderText, { color: colors.text + "60" }]}
              >
                Tap to add photo
              </Text>
            </Pressable>
          )}
        </View>
      </View>
    </FormField>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  photoButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  photoButtonText: {
    fontSize: 12,
    fontWeight: "500",
    marginLeft: 4,
  },
  removeButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  removeButtonText: {
    fontSize: 12,
    fontWeight: "500",
    marginLeft: 4,
  },
  imageSection: {
    position: "relative",
  },
  imageContainer: {
    position: "relative",
  },
  crimeImage: {
    width: "100%",
    height: 140,
    borderRadius: 6,
  },
  overlayButton: {
    position: "absolute",
    top: 8,
    right: 8,
    padding: 8,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  imagePlaceholder: {
    width: "100%",
    height: 140,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderStyle: "dashed",
  },
  placeholderText: {
    fontSize: 14,
    marginTop: 8,
  },
});
