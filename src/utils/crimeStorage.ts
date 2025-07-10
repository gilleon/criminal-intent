import AsyncStorage from "@react-native-async-storage/async-storage";
import { Crime } from "../hooks/useCrimeForm";

const CRIMES_STORAGE_KEY = "crimes";

export const crimeStorage = {
  // Get all crimes
  async getAllCrimes(): Promise<Crime[]> {
    try {
      const crimesJson = await AsyncStorage.getItem(CRIMES_STORAGE_KEY);
      return crimesJson ? JSON.parse(crimesJson) : [];
    } catch (error) {
      console.error("Failed to get crimes:", error);
      return [];
    }
  },

  // Save a new crime (with UUID)
  async saveCrime(crime: Crime): Promise<void> {
    try {
      const crimes = await this.getAllCrimes();
      crimes.push(crime);
      await AsyncStorage.setItem(CRIMES_STORAGE_KEY, JSON.stringify(crimes));
    } catch {
      throw new Error("Failed to save crime");
    }
  },

  // Update an existing crime by UUID
  async updateCrime(updatedCrime: Crime): Promise<void> {
    try {
      const crimes = await this.getAllCrimes();
      const index = crimes.findIndex((c) => c.id === updatedCrime.id);

      if (index !== -1) {
        crimes[index] = {
          ...updatedCrime,
          updatedAt: new Date().toISOString(),
        };
        await AsyncStorage.setItem(CRIMES_STORAGE_KEY, JSON.stringify(crimes));
      } else {
        throw new Error(`Crime with UUID ${updatedCrime.id} not found`);
      }
    } catch {
      throw new Error("Failed to update crime");
    }
  },

  // Delete a crime by UUID
  async deleteCrime(crimeId: string): Promise<void> {
    try {
      const crimes = await this.getAllCrimes();
      const filteredCrimes = crimes.filter((c) => c.id !== crimeId);
      await AsyncStorage.setItem(
        CRIMES_STORAGE_KEY,
        JSON.stringify(filteredCrimes)
      );
    } catch {
      throw new Error("Failed to delete crime");
    }
  },

  // Get a single crime by UUID
  async getCrimeById(crimeId: string): Promise<Crime | null> {
    try {
      const crimes = await this.getAllCrimes();
      return crimes.find((c) => c.id === crimeId) || null;
    } catch (error) {
      console.error(`Failed to get crime by UUID ${crimeId}:`, error);
      return null;
    }
  },

  // Search crimes by title or details
  async searchCrimes(query: string): Promise<Crime[]> {
    try {
      const crimes = await this.getAllCrimes();
      const lowercaseQuery = query.toLowerCase();
      return crimes.filter(
        (crime) =>
          crime.title.toLowerCase().includes(lowercaseQuery) ||
          crime.details.toLowerCase().includes(lowercaseQuery)
      );
    } catch (error) {
      console.error("Failed to search crimes:", error);
      return [];
    }
  },

  // Clear all crimes (useful for development/testing)
  async clearAllCrimes(): Promise<void> {
    try {
      await AsyncStorage.removeItem(CRIMES_STORAGE_KEY);
    } catch {
      throw new Error("Failed to clear crimes");
    }
  },

  // Get crime statistics
  async getCrimeStats(): Promise<{
    total: number;
    solved: number;
    unsolved: number;
    solvedPercentage: number;
  }> {
    try {
      const crimes = await this.getAllCrimes();
      const total = crimes.length;
      const solved = crimes.filter((crime) => crime.solved).length;
      const unsolved = total - solved;
      const solvedPercentage =
        total > 0 ? Math.round((solved / total) * 100) : 0;

      return {
        total,
        solved,
        unsolved,
        solvedPercentage,
      };
    } catch (error) {
      console.error("Failed to get crime statistics:", error);
      return {
        total: 0,
        solved: 0,
        unsolved: 0,
        solvedPercentage: 0,
      };
    }
  },

  // Get crimes by solved status
  async getCrimesBySolvedStatus(solved: boolean): Promise<Crime[]> {
    try {
      const crimes = await this.getAllCrimes();
      return crimes.filter((crime) => crime.solved === solved);
    } catch (error) {
      console.error("Failed to get crimes by solved status:", error);
      return [];
    }
  },

  // Get recent crimes (last N crimes)
  async getRecentCrimes(limit: number = 5): Promise<Crime[]> {
    try {
      const crimes = await this.getAllCrimes();
      return crimes
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        .slice(0, limit);
    } catch (error) {
      console.error("Failed to get recent crimes:", error);
      return [];
    }
  },

  // Bulk operations
  async bulkDeleteCrimes(crimeIds: string[]): Promise<void> {
    try {
      const crimes = await this.getAllCrimes();
      const filteredCrimes = crimes.filter(
        (crime) => !crimeIds.includes(crime.id)
      );
      await AsyncStorage.setItem(
        CRIMES_STORAGE_KEY,
        JSON.stringify(filteredCrimes)
      );
    } catch {
      throw new Error("Failed to bulk delete crimes");
    }
  },

  // Export crimes data (for backup/sharing)
  async exportCrimes(): Promise<string> {
    try {
      const crimes = await this.getAllCrimes();
      return JSON.stringify(crimes, null, 2);
    } catch {
      throw new Error("Failed to export crimes");
    }
  },

  // Import crimes data (for restore)
  async importCrimes(
    crimesData: string,
    append: boolean = false
  ): Promise<void> {
    try {
      const importedCrimes: Crime[] = JSON.parse(crimesData);

      if (append) {
        const existingCrimes = await this.getAllCrimes();
        const allCrimes = [...existingCrimes, ...importedCrimes];
        await AsyncStorage.setItem(
          CRIMES_STORAGE_KEY,
          JSON.stringify(allCrimes)
        );
      } else {
        await AsyncStorage.setItem(
          CRIMES_STORAGE_KEY,
          JSON.stringify(importedCrimes)
        );
      }
    } catch {
      throw new Error("Failed to import crimes");
    }
  },
};
