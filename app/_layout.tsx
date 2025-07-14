import React, { useContext } from "react";
import { Stack } from "expo-router";
import { ThemeProvider, useTheme } from "../src/context/ThemeContext";
import HeaderRight from "../src/components/HeaderRight";
import CrimeDetailHeader from "../src/components/CrimeDetailHeader";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <StackWithTheme />
    </ThemeProvider>
  );
}

function StackWithTheme() {
  const { theme, colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerRight: () => <HeaderRight />,
        headerStyle: {
          backgroundColor: theme === "light" ? "#f8f9fa" : "#2d2d2d",
        },
        headerTintColor: theme === "light" ? "#343a40" : "#f8f9fa",
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 24,
          color: theme === "light" ? "#343a40" : "#f8f9fa",
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerShown: true,
          title: "Criminal Intent",
        }}
      />
      <Stack.Screen
        name="settings"
        options={{
          headerShown: true,
          title: "Settings",
          headerRight: () => null,
        }}
      />
      <Stack.Screen
        name="crime-detail"
        options={{
          headerShown: true,
          title: "Criminal Intent",
          headerRight: () => <CrimeDetailHeader />,
        }}
      />
    </Stack>
  );
}
