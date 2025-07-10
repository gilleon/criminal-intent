import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AntDesign from "@expo/vector-icons/AntDesign";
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
        <AntDesign name="plus" size={24} color={colors.primary} />
      </Pressable>
      
      <Pressable
        onPress={() => router.push('/settings')}
        style={({ pressed }) => [
          styles.iconContainer,
          styles.lastIcon,
          { opacity: pressed ? 0.7 : 1 }
        ]}
      >
        <AntDesign name="setting" size={24} color={colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingRight: 0,
  },
  iconContainer: {
    marginLeft: 12,
    padding: 0,
    marginRight: 12,
  },
  lastIcon: {
    marginRight: 0,
  }
});
