import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useRouter } from "expo-router";
import { useTheme } from "../context/ThemeContext";

export default function HeaderRight() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => router.push("/crime-detail")}
        style={({ pressed }) => [
          styles.iconContainer,
          { opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <AntDesign name="plus" size={24} color={colors.primary} />
      </Pressable>

      <Pressable
        onPress={() => router.push("/settings")}
        style={({ pressed }) => [
          styles.iconContainer,
          styles.lastIcon,
          { opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <AntDesign name="setting" size={24} color={colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingRight: 0,
    paddingLeft: 8,
  },
  iconContainer: {
    padding: 8,
    marginLeft: 8,
    borderRadius: 20,
    minWidth: 40,
    minHeight: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  lastIcon: {
    marginRight: 0,
  },
});
