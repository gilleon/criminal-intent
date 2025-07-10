import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import ThemeOption from '../components/ThemeOption';

export default function SettingsScreen() {
  const { theme, colors, setTheme, themes, styles: themeStyles } = useTheme();
  
  return (
    <ScrollView style={[themeStyles.container, styles.container]}>
      <Text style={[themeStyles.text, styles.sectionTitle]}>Theme</Text>
      <View style={styles.themeGrid}>
        {(Object.keys(themes) as Array<keyof typeof themes>).map((themeName) => (
          <ThemeOption
            key={themeName}
            themeName={themeName}
            themeColors={themes[themeName]}
            isSelected={theme === themeName}
            onSelect={(themeName) => setTheme(themeName as any)}
            accentColor={colors.primary}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 24,
    marginBottom: 12,
  },
  themeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 8,
  }
});
