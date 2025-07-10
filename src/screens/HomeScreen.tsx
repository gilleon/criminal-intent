import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  ActivityIndicator,
  Image,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";

import { Crime } from "../hooks/useCrimeForm";

export default function HomeScreen() {
  const router = useRouter();
  const { colors, styles: themeStyles } = useTheme();
  const [crimes, setCrimes] = useState<Crime[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadCrimes();
    }, [])
  );

  const loadCrimes = async () => {
    try {
      setLoading(true);
      const crimesJson = await AsyncStorage.getItem("crimes");

      if (crimesJson) {
        const loadedCrimes: Crime[] = JSON.parse(crimesJson);
        loadedCrimes.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setCrimes(loadedCrimes);
      } else {
        setCrimes([]);
      }
    } catch {
      setCrimes([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const renderCrimeItem = ({ item }: { item: Crime }) => (
    <Pressable
      style={({ pressed }) => [
        styles.crimeItem,
        {
          backgroundColor: colors.background,
          borderLeftColor: item.solved ? colors.primary : colors.secondary,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
      onPress={() =>
        router.push({
          pathname: "/crime-detail",
          params: {
            id: item.id,
            mode: "edit",
          },
        })
      }
    >
      <View style={styles.crimeItemContent}>
        <Text style={[themeStyles.text, styles.crimeTitle]} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={[themeStyles.text, styles.crimeDetails]} numberOfLines={2}>
          {item.details}
        </Text>
        <Text style={[themeStyles.text, styles.crimeDate]}>
          {formatDate(item.date)}
        </Text>
        <Text style={[themeStyles.text, styles.crimeId]}>
          ID: {item.id.slice(0, 8)}...
        </Text>
      </View>

      {item.image && (
        <Image source={{ uri: item.image }} style={styles.thumbnailImage} />
      )}

      {item.solved && (
        <View style={[styles.solvedBadge, { backgroundColor: colors.primary }]}>
          <Ionicons name="checkmark" size={16} color="#fff" />
        </View>
      )}
    </Pressable>
  );

  if (loading) {
    return (
      <View style={[themeStyles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={[themeStyles.container, styles.container]}>
      <Text style={themeStyles.title}>Criminal Intent</Text>

      {crimes.length > 0 ? (
        <FlatList
          data={crimes}
          renderItem={renderCrimeItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons
            name="document-text-outline"
            size={64}
            color={colors.text + "40"}
          />
          <Text style={[themeStyles.text, styles.emptyText]}>
            No crime reports yet
          </Text>
          <Text style={[themeStyles.text, styles.emptySubtext]}>
            Add your first crime report using the + button above
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  loadingContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: {
    padding: 16,
  },
  crimeItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    shadowColor: "black",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  crimeItemContent: {
    flex: 1,
    marginRight: 8,
  },
  crimeTitle: {
    fontWeight: "600",
    fontSize: 16,
    marginBottom: 4,
  },
  crimeDetails: {
    fontSize: 14,
    marginBottom: 4,
    opacity: 0.8,
  },
  crimeDate: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 2,
  },
  crimeId: {
    fontSize: 10,
    opacity: 0.5,
    fontFamily: "monospace",
  },
  thumbnailImage: {
    width: 60,
    height: 60,
    borderRadius: 4,
    marginLeft: 8,
  },
  solvedBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    marginTop: 64,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "500",
    marginTop: 16,
    marginBottom: 8,
    textAlign: "center",
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: "center",
    opacity: 0.7,
  },
});
