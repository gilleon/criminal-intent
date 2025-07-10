import React from "react";
import { StatusBar } from "expo-status-bar";
import { ThemeProvider } from "./src/context/ThemeContext";
import { AppLoader } from "./src/components/AppLoader";

export default function App() {
  return (
    <ThemeProvider>
      <AppLoader>
        <StatusBar style="auto" />
      </AppLoader>
    </ThemeProvider>
  );
}
