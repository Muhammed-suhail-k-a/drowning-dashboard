// ============================================================
// hooks/useLiveData.js
// Custom hooks that abstract Firestore subscriptions.
// Components simply call these hooks; no Firebase code in UI.
// ============================================================

import { useState, useEffect, useRef } from "react";
import {
  subscribeToLiveData,
  subscribeToHistory,
} from "../firebase/firestoreService";
import { playDangerAlert } from "../utils/alertSound";

/**
 * useLiveData — subscribes to the drowning_data collection.
 * Returns: { persons, dangerPersons, stats, chartData }
 */
export const useLiveData = () => {
  const [persons, setPersons] = useState([]);
  const prevDangerIds = useRef(new Set());

  useEffect(() => {
    const unsubscribe = subscribeToLiveData((data) => {
      // Sort: danger cases first, then alphabetically by person_id
      const sorted = [...data].sort((a, b) => {
        if (b.prediction !== a.prediction) return b.prediction - a.prediction;
        return a.person_id.localeCompare(b.person_id);
      });
      setPersons(sorted);

      // Detect newly-entered danger persons and play alert
      const currentDangerIds = new Set(
        data.filter((p) => p.prediction === 1).map((p) => p.person_id)
      );
      const newDangers = [...currentDangerIds].filter(
        (id) => !prevDangerIds.current.has(id)
      );
      if (newDangers.length > 0) {
        playDangerAlert();
      }
      prevDangerIds.current = currentDangerIds;
    });

    return () => unsubscribe();
  }, []);

  // Derived stats
  const dangerPersons = persons.filter((p) => p.prediction === 1);
  const safePersons = persons.filter((p) => p.prediction === 0);
  const stats = {
    total: persons.length,
    safe: safePersons.length,
    danger: dangerPersons.length,
    systemOnline: persons.length > 0,
  };

  // Prepare chart data: last reading per person indexed by person_id
  const chartData = persons.map((p) => ({
    name: p.person_id,
    heart_rate: p.heart_rate,
    spo2: p.spo2,
    depth: parseFloat((p.depth || 0).toFixed(2)),
  }));

  return { persons, dangerPersons, safePersons, stats, chartData };
};

/**
 * useHistory — subscribes to the drowning_history collection.
 * Returns the most recent 50 log entries.
 */
export const useHistory = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribeToHistory((data) => {
      setHistory(data);
    });
    return () => unsubscribe();
  }, []);

  return history;
};
