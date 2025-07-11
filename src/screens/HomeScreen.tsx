import React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useRouter } from "expo-router";
import { useCrimeList } from "../hooks/useCrimeList";
import { CrimeListItem } from "../components/CrimeListItem";
import { EmptyState } from "../components/EmptyState";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { Crime } from "../hooks/useCrimeForm";

export default function HomeScreen() {
  const router = useRouter();
  const { styles: themeStyles } = useTheme();
  const { crimes, loading } = useCrimeList();

  const handleCrimePress = (crimeId: string) => {
    router.push({
      pathname: "/crime-detail",
      params: { id: crimeId, mode: "edit" },
    });
  };

  const renderCrimeItem = ({ item }: { item: Crime }) => (
    <CrimeListItem crime={item} onPress={handleCrimePress} />
  );

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <View style={[themeStyles.container, styles.container]}>
      {crimes.length > 0 ? (
        <FlatList
          data={crimes}
          renderItem={renderCrimeItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <EmptyState
          title="No crime reports yet"
          subtitle="Add your first crime report using the + button above"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  listContent: {
    padding: 16,
  },
});
