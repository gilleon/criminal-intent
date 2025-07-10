import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function HomeScreen() {
  const { styles: themeStyles } = useTheme();

  return (
    <View style={themeStyles.container}>
      <Text style={themeStyles.title}>Welcome</Text>
      <Text style={themeStyles.text}>
        Welcome to the Criminal Intent app. This application helps track various crimes 
        that you witness in your daily life.
      </Text>
    </View>
  );
}
