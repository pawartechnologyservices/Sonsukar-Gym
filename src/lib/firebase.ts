// lib/firebase/config.ts
import { initializeApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';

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

// Initialize services
export const db = getFirestore(app);
export const storage = getStorage(app);

// Firebase collections
export const COLLECTIONS = {
  ACTIVITIES: 'activities',
  ACTIVITY_IMAGES: 'activity_images',
  ACTIVITY_VIDEOS: 'activity_videos'
} as const;

// Types
export interface Activity {
  id: string;
  name: string;
  description: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface MediaItem {
  id: string;
  activityId: string;
  url: string;
  type: 'image' | 'video';
  filename: string;
  size: number;
  mimeType: string;
  uploadedAt: string;
  metadata?: {
    width?: number;
    height?: number;
    duration?: number;
  };
}