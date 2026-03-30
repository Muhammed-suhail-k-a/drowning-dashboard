// ============================================================
// firebase/firestoreService.js
// All Firestore read/write operations are centralized here.
// Collection: "drowning_data"
// Document ID: person_id (e.g., "P001")
// ============================================================

import {
  collection,
  doc,
  setDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp,
  addDoc,
} from "firebase/firestore";
import { db } from "./config";

export const COLLECTION_NAME = "drowning_data";
export const HISTORY_COLLECTION = "drowning_history";

/**
 * Write or overwrite a person's latest sensor reading to Firestore.
 * Uses person_id as the document ID so each person has one live doc.
 */
export const upsertPersonData = async (personData) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, personData.person_id);
    await setDoc(docRef, {
      ...personData,
      timestamp: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error writing to Firestore:", error);
  }
};

/**
 * Also log each reading to a history collection for the log panel.
 */
export const logHistoryEntry = async (personData) => {
  try {
    await addDoc(collection(db, HISTORY_COLLECTION), {
      ...personData,
      timestamp: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error logging history:", error);
  }
};

/**
 * Subscribe to real-time updates from the drowning_data collection.
 * Calls `callback` whenever any document changes.
 * Returns an unsubscribe function.
 */
export const subscribeToLiveData = (callback) => {
  const colRef = collection(db, COLLECTION_NAME);
  const unsubscribe = onSnapshot(colRef, (snapshot) => {
    const persons = [];
    snapshot.forEach((docSnap) => {
      persons.push({ id: docSnap.id, ...docSnap.data() });
    });
    callback(persons);
  });
  return unsubscribe;
};

/**
 * Subscribe to the most recent 50 history log entries.
 */
export const subscribeToHistory = (callback) => {
  const q = query(
    collection(db, HISTORY_COLLECTION),
    orderBy("timestamp", "desc"),
    limit(50)
  );
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const entries = [];
    snapshot.forEach((docSnap) => {
      entries.push({ id: docSnap.id, ...docSnap.data() });
    });
    callback(entries);
  });
  return unsubscribe;
};
