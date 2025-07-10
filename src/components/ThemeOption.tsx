import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

interface ThemeOptionProps {
  themeName: string;
  themeColors: {
    background: string;
    text: string;
    primary: string;
    secondary: string;
  };
  isSelected: boolean;
  onSelect: (themeName: string) => void;
  accentColor: string;
}

const ThemeOption: React.FC<ThemeOptionProps> = ({
  themeName,
  themeColors,
  isSelected,
  onSelect,
  accentColor
}) => (
  <Pressable
    style={({ pressed }) => [
      styles.themeOption,
      {
        backgroundColor: themeColors.background,
        borderColor: isSelected ? accentColor : 'transparent',
        opacity: pressed ? 0.85 : 1,
      },
    ]}
    onPress={() => onSelect(themeName)}
  >
    <View style={styles.themeColorPreview}>
      {[themeColors.primary, themeColors.secondary, themeColors.text].map((color, index) => (
        <View key={index} style={[styles.colorSample, { backgroundColor: color }]} />
      ))}
    </View>
    <Text style={[styles.themeLabel, { color: themeColors.text }]}>
      {themeName.charAt(0).toUpperCase() + themeName.slice(1)}
    </Text>
    {isSelected && (
      <View style={[styles.selectedIndicator, { backgroundColor: themeColors.primary }]} />
    )}
  </Pressable>
);

const styles = StyleSheet.create({
  themeOption: {
    width: '48%',
    aspectRatio: 1.5,
    borderRadius: 8,
    marginBottom: 16,
    padding: 12,
    justifyContent: 'space-between',
    borderWidth: 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  themeColorPreview: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  colorSample: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  themeLabel: {
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 8,
  },
  selectedIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
  }
});

export default ThemeOption;