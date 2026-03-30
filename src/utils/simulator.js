// ============================================================
// utils/simulator.js
// Generates realistic multi-person sensor data and writes to
// Firestore every few seconds to simulate live IoT devices.
// ============================================================

import { upsertPersonData, logHistoryEntry } from "../firebase/firestoreService";

// Pool of simulated persons at the water facility
export const PERSONS = [
  { id: "P001", name: "Arjun Menon", age: 24 },
  { id: "P002", name: "Priya Nair", age: 19 },
  { id: "P003", name: "Rahul Das", age: 31 },
  { id: "P004", name: "Sneha Pillai", age: 16 },
  { id: "P005", name: "Aditya Varma", age: 28 },
  { id: "P006", name: "Kavya Krishnan", age: 22 },
  { id: "P007", name: "Rohan Iyer", age: 35 },
  { id: "P008", name: "Meera Suresh", age: 17 },
];

/** Returns a random float between min and max, rounded to 2dp */
const rand = (min, max) => parseFloat((Math.random() * (max - min) + min).toFixed(2));

/** Random integer between min and max inclusive */
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

/**
 * Generates sensor data for a single person.
 * forceDanger=true simulates a drowning scenario.
 */
export const generatePersonData = (person, forceDanger = false) => {
  let heart_rate, spo2, depth, immersion, prediction;

  if (forceDanger) {
    // Drowning scenario: high HR, low SpO2, significant depth, submerged
    heart_rate = randInt(110, 145);
    spo2 = randInt(80, 89);
    depth = rand(2.0, 5.0);
    immersion = true;
    prediction = 1;
  } else {
    // Normal swimming / standing near pool
    const isSwimming = Math.random() > 0.3;
    heart_rate = randInt(60, 105);
    spo2 = randInt(95, 100);
    depth = isSwimming ? rand(0.3, 1.8) : rand(0, 0.3);
    immersion = isSwimming;
    prediction = 0;
  }

  return {
    person_id: person.id,
    name: person.name,
    age: person.age,
    heart_rate,
    spo2,
    depth,
    immersion,
    prediction,
    // client-side timestamp for immediate UI use before server timestamp resolves
    client_timestamp: new Date().toISOString(),
  };
};

/**
 * Starts the simulation loop.
 * - Runs every `intervalMs` milliseconds.
 * - Each cycle: generates data for all persons, randomly forces 0–2 persons into danger.
 * - Writes each reading to Firestore (live doc + history).
 * Returns a cleanup function to stop the simulation.
 */
export const startSimulation = (intervalMs = 4000) => {
  const run = async () => {
    // Randomly decide which persons are in danger this cycle (0–2 persons)
    const dangerCount = Math.random() < 0.3 ? randInt(1, 2) : 0;
    const shuffled = [...PERSONS].sort(() => Math.random() - 0.5);
    const dangerPersonIds = new Set(
      shuffled.slice(0, dangerCount).map((p) => p.id)
    );

    // Generate and upload data for every person
    const promises = PERSONS.map(async (person) => {
      const isDanger = dangerPersonIds.has(person.id);
      const data = generatePersonData(person, isDanger);

      // Write live status doc (overwrite)
      await upsertPersonData(data);

      // Also write to history log
      await logHistoryEntry(data);
    });

    await Promise.all(promises);
  };

  // Run immediately, then on interval
  run();
  const intervalId = setInterval(run, intervalMs);

  // Return cleanup
  return () => clearInterval(intervalId);
};
