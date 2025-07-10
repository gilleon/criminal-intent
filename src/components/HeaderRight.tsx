import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function HeaderRight() {
  const router = useRouter();
  const { colors } = useTheme();
  
  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => router.push('/crime-detail')}
        style={({ pressed }) => [
          styles.iconContainer,
          { opacity: pressed ? 0.7 : 1 }
        ]}
      >
        <Ionicons name="add-circle-outline" size={24} color={colors.primary} />
      </Pressable>
      
      <Pressable
        onPress={() => router.push('/settings')}
        style={({ pressed }) => [
          styles.iconContainer,
          { opacity: pressed ? 0.7 : 1 }
        ]}
      >
        <Ionicons name="settings-outline" size={24} color={colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: 15,
    padding: 8,
  }
});
