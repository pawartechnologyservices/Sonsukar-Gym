import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';


const firebaseConfig = {
  apiKey: "AIzaSyABBn0KIkZuuzmOhe1bQxFt3eHI5RRE8X8",
  authDomain: "sonsurkar-gym.firebaseapp.com",
  projectId: "sonsurkar-gym",
  storageBucket: "sonsurkar-gym.firebasestorage.app",
  messagingSenderId: "250021958005",
  appId: "1:250021958005:web:1fc7099f4a2525ef83433c",
  measurementId: "G-E9MHSEQH1S"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
