import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { crimeStorage } from "../utils/crimeStorage";
import { Crime } from "./useCrimeForm";

export const useCrimeList = () => {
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
      const loadedCrimes = await crimeStorage.getAllCrimes();
      setCrimes(loadedCrimes);
    } catch {
      setCrimes([]);
    } finally {
      setLoading(false);
    }
  };

  return { crimes, loading };
};
