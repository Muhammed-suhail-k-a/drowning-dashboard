// ============================================================
// firebase/config.js
// REPLACE the firebaseConfig object below with your own
// Firebase project credentials from:
// Firebase Console → Project Settings → Your apps → SDK setup
// ============================================================

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// 🔧 REPLACE THIS with your actual Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize and export Firestore database
export const db = getFirestore(app);

export default app;
