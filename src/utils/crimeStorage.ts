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

  // Save a new crime
  async saveCrime(crime: Crime): Promise<void> {
    try {
      const crimes = await this.getAllCrimes();
      crimes.push(crime);
      await AsyncStorage.setItem(CRIMES_STORAGE_KEY, JSON.stringify(crimes));
    } catch (error) {
      throw new Error("Failed to save crime");
    }
  },

  // Update an existing crime
  async updateCrime(updatedCrime: Crime): Promise<void> {
    try {
      const crimes = await this.getAllCrimes();
      const index = crimes.findIndex((c) => c.id === updatedCrime.id);

      if (index !== -1) {
        crimes[index] = updatedCrime;
        await AsyncStorage.setItem(CRIMES_STORAGE_KEY, JSON.stringify(crimes));
      } else {
        throw new Error("Crime not found");
      }
    } catch (error) {
      throw new Error("Failed to update crime");
    }
  },

  // Delete a crime
  async deleteCrime(crimeId: string): Promise<void> {
    try {
      const crimes = await this.getAllCrimes();
      const filteredCrimes = crimes.filter((c) => c.id !== crimeId);
      await AsyncStorage.setItem(
        CRIMES_STORAGE_KEY,
        JSON.stringify(filteredCrimes)
      );
    } catch (error) {
      throw new Error("Failed to delete crime");
    }
  },

  // Get a single crime by ID
  async getCrimeById(crimeId: string): Promise<Crime | null> {
    try {
      const crimes = await this.getAllCrimes();
      return crimes.find((c) => c.id === crimeId) || null;
    } catch (error) {
      console.error("Failed to get crime by ID:", error);
      return null;
    }
  },
};
