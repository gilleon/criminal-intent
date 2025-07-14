import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useTheme } from "../../context/ThemeContext";
import FormField from "./FormField";

type DatePickerFieldProps = {
  label: string;
  date: Date;
  onDateChange: (date: Date) => void;
  style?: any;
};

export default function DatePickerField({
  label,
  date,
  onDateChange,
  style,
}: DatePickerFieldProps) {
  const { colors, styles: themeStyles } = useTheme();
  const [showPicker, setShowPicker] = useState(false);

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowPicker(false);

    if (selectedDate) {
      onDateChange(selectedDate);
    }
  };

  const showDatePicker = () => {
    setShowPicker(true);
  };

  return (
    <FormField label={label} style={style}>
      <View>
        <Pressable
          style={[
            styles.dateButton,
            {
              backgroundColor: colors.background,
              borderColor: colors.text + "40",
            },
          ]}
          onPress={showDatePicker}
        >
          <Text
            style={[styles.dateButtonText, { color: colors.text }]}
            numberOfLines={1}
          >
            {formatDate(date)}
          </Text>
          <Ionicons name="calendar" size={20} color={colors.primary} />
        </Pressable>

        {showPicker && (
          <View>
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={handleDateChange}
              maximumDate={new Date()}
            />
            {Platform.OS === "ios" && (
              <Pressable
                style={[styles.doneButton, { backgroundColor: colors.primary }]}
                onPress={() => setShowPicker(false)}
              >
                <Text
                  style={[styles.doneButtonText, { color: colors.background }]}
                >
                  Done
                </Text>
              </Pressable>
            )}
          </View>
        )}
      </View>
    </FormField>
  );
}

const styles = StyleSheet.create({
  dateButton: {
    flexDirection: "row",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    minHeight: 44,
  },
  dateButtonText: {
    fontSize: 16,
    flex: 1,
    fontWeight: "500",
  },
  doneButton: {
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  doneButtonText: {
    fontSize: 16,
    fontWeight: "500",
  },
});
