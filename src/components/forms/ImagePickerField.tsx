import React from "react";
import { View, Text, Pressable, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";
import FormField from "./FormField";

type ImagePickerFieldProps = {
  label: string;
  imageUri: string | null;
  onPickImage: () => void;
};

export default function ImagePickerField({
  label,
  imageUri,
  onPickImage,
}: ImagePickerFieldProps) {
  const { colors } = useTheme();

  return (
    <FormField label={label}>
      <View>
        <Pressable
          style={[styles.photoButton, { backgroundColor: colors.primary }]}
          onPress={onPickImage}
        >
          <Ionicons name="camera" size={18} color="#fff" />
          <Text style={styles.photoButtonText}>Select</Text>
        </Pressable>

        <View style={styles.imageSection}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.crimeImage} />
          ) : (
            <View
              style={[
                styles.imagePlaceholder,
                { backgroundColor: colors.text + "20" },
              ]}
            >
              <Ionicons
                name="image-outline"
                size={32}
                color={colors.text + "60"}
              />
              <Text
                style={[styles.placeholderText, { color: colors.text + "60" }]}
              >
                No photo selected
              </Text>
            </View>
          )}
        </View>
      </View>
    </FormField>
  );
}

const styles = StyleSheet.create({
  photoButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  photoButtonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
    marginLeft: 4,
  },
  imageSection: { position: "relative" },
  crimeImage: { width: "100%", height: 140, borderRadius: 6 },
  imagePlaceholder: {
    width: "100%",
    height: 140,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: { fontSize: 14, marginTop: 8 },
});
