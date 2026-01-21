import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyABBn0KIkZuuzmOhe1bQxFt3eHI5RRE8X8",
  authDomain: "sonsurkar-gym.firebaseapp.com",
  projectId: "sonsurkar-gym",
  storageBucket: "sonsurkar-gym.firebasestorage.app",
  messagingSenderId: "250021958005",
  appId: "1:250021958005:web:1fc7099f4a2525ef83433c",
  measurementId: "G-E9MHSEQH1S"
};


// Initialize Firebase (Singleton pattern to prevent re-initialization errors)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// EXPORT ALL SERVICES REQUIRED BY YOUR APP
export const auth = getAuth(app);           // Fixes AuthContext error
export const db = getFirestore(app);        // Fixes firestore.ts 'db' error
export const storage = getStorage(app);     // Fixes firestore.ts 'storage' error
export const database = getDatabase(app);   // Fixes ImageUploader error

export default app;