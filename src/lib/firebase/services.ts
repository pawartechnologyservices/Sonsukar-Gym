// lib/firebase/services.ts
import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  doc, 
  updateDoc, 
  deleteDoc, 
  getDoc,
  Timestamp,
  Firestore 
} from 'firebase/firestore';
import { 
  getStorage, 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject,
  FirebaseStorage 
} from 'firebase/storage';

// Firebase configuration - UPDATE WITH YOUR CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyABBn0KIkZuuzmOhe1bQxFt3eHI5RRE8X8",
  authDomain: "sonsurkar-gym.firebaseapp.com",
  projectId: "sonsurkar-gym",
  storageBucket: "sonsurkar-gym.firebasestorage.app",
  messagingSenderId: "250021958005",
  appId: "1:250021958005:web:1fc7099f4a2525ef83433c",
  measurementId: "G-E9MHSEQH1S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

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
  firebaseActivityId?: string; // Added to match your services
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
  storagePath?: string;
}

// Export Firebase instances for use in other files
export { db, storage };

// Activity Service
export const ActivityService = {
  // Get all activities
  async getAllActivities(): Promise<Activity[]> {
    try {
      const activitiesRef = collection(db, COLLECTIONS.ACTIVITIES);
      const q = query(activitiesRef, orderBy('name', 'asc')); // Changed to name order for CMS dropdown
      const snapshot = await getDocs(q);
      
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Activity[];
    } catch (error) {
      console.error('Error fetching activities:', error);
      // Return empty array instead of throwing for better UX
      return [];
    }
  },

  // Get activity by ID
  async getActivityById(id: string): Promise<Activity | null> {
    try {
      const activityRef = doc(db, COLLECTIONS.ACTIVITIES, id);
      const snapshot = await getDoc(activityRef);
      
      if (snapshot.exists()) {
        return {
          id: snapshot.id,
          ...snapshot.data()
        } as Activity;
      }
      return null;
    } catch (error) {
      console.error('Error fetching activity:', error);
      return null;
    }
  },

  // Get activity by name (for matching with your existing services)
  async getActivityByName(name: string): Promise<Activity | null> {
    try {
      const activitiesRef = collection(db, COLLECTIONS.ACTIVITIES);
      const q = query(activitiesRef, where('name', '==', name));
      const snapshot = await getDocs(q);
      
      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        return {
          id: doc.id,
          ...doc.data()
        } as Activity;
      }
      return null;
    } catch (error) {
      console.error('Error fetching activity by name:', error);
      return null;
    }
  },

  // Create new activity
  async createActivity(activityData: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const now = new Date().toISOString();
      const activityRef = await addDoc(collection(db, COLLECTIONS.ACTIVITIES), {
        ...activityData,
        createdAt: now,
        updatedAt: now
      });
      
      return activityRef.id;
    } catch (error) {
      console.error('Error creating activity:', error);
      throw error;
    }
  },

  // Create multiple activities (for initial setup)
  async createInitialActivities(activities: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>[]): Promise<string[]> {
    try {
      const ids: string[] = [];
      const now = new Date().toISOString();
      
      for (const activityData of activities) {
        const activityRef = await addDoc(collection(db, COLLECTIONS.ACTIVITIES), {
          ...activityData,
          createdAt: now,
          updatedAt: now
        });
        ids.push(activityRef.id);
      }
      
      return ids;
    } catch (error) {
      console.error('Error creating initial activities:', error);
      throw error;
    }
  },

  // Update activity
  async updateActivity(id: string, updates: Partial<Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>>): Promise<void> {
    try {
      const activityRef = doc(db, COLLECTIONS.ACTIVITIES, id);
      await updateDoc(activityRef, {
        ...updates,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error updating activity:', error);
      throw error;
    }
  },

  // Delete activity
  async deleteActivity(id: string): Promise<void> {
    try {
      // First, delete all media associated with this activity
      await MediaService.deleteAllMediaForActivity(id);
      
      // Then delete the activity
      const activityRef = doc(db, COLLECTIONS.ACTIVITIES, id);
      await deleteDoc(activityRef);
    } catch (error) {
      console.error('Error deleting activity:', error);
      throw error;
    }
  },

  // Check if activity exists
  async activityExists(name: string): Promise<boolean> {
    try {
      const activitiesRef = collection(db, COLLECTIONS.ACTIVITIES);
      const q = query(activitiesRef, where('name', '==', name));
      const snapshot = await getDocs(q);
      return !snapshot.empty;
    } catch (error) {
      console.error('Error checking if activity exists:', error);
      return false;
    }
  },

  // Get or create activity (for your services integration)
  async getOrCreateActivity(activityData: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      // Check if activity exists
      const existingActivity = await this.getActivityByName(activityData.name);
      if (existingActivity) {
        return existingActivity.id;
      }
      
      // Create new activity
      return await this.createActivity(activityData);
    } catch (error) {
      console.error('Error getting or creating activity:', error);
      throw error;
    }
  }
};

// Media Service
export const MediaService = {
  // Upload media file
  async uploadMedia(
    file: File,
    activityId: string,
    type: 'image' | 'video',
    metadata?: { width?: number; height?: number; duration?: number }
  ): Promise<MediaItem> {
    try {
      // Generate unique filename
      const timestamp = Date.now();
      const fileExtension = file.name.split('.').pop();
      const filename = `${timestamp}_${Math.random().toString(36).substring(7)}.${fileExtension}`;
      
      // Upload to Firebase Storage
      const storagePath = `activities/${activityId}/${type}s/${filename}`;
      const storageRef = ref(storage, storagePath);
      await uploadBytes(storageRef, file);
      
      // Get download URL
      const downloadURL = await getDownloadURL(storageRef);
      
      // Save metadata to Firestore
      const mediaRef = await addDoc(collection(db, 
        type === 'image' ? COLLECTIONS.ACTIVITY_IMAGES : COLLECTIONS.ACTIVITY_VIDEOS
      ), {
        activityId,
        url: downloadURL,
        type,
        filename: file.name,
        size: file.size,
        mimeType: file.type,
        uploadedAt: new Date().toISOString(),
        metadata: metadata || {},
        storagePath
      });
      
      return {
        id: mediaRef.id,
        activityId,
        url: downloadURL,
        type,
        filename: file.name,
        size: file.size,
        mimeType: file.type,
        uploadedAt: new Date().toISOString(),
        metadata,
        storagePath
      };
    } catch (error) {
      console.error('Error uploading media:', error);
      throw error;
    }
  },

  // Upload multiple media files
  async uploadMultipleMedia(
    files: File[],
    activityId: string,
    type: 'image' | 'video'
  ): Promise<MediaItem[]> {
    try {
      const uploadPromises = files.map(file => 
        this.uploadMedia(file, activityId, type)
      );
      return await Promise.all(uploadPromises);
    } catch (error) {
      console.error('Error uploading multiple media:', error);
      throw error;
    }
  },

  // Get all media for an activity
  async getMediaForActivity(activityId: string): Promise<MediaItem[]> {
    try {
      // Get images
      const imagesRef = collection(db, COLLECTIONS.ACTIVITY_IMAGES);
      const imagesQuery = query(
        imagesRef,
        where('activityId', '==', activityId),
        orderBy('uploadedAt', 'desc')
      );
      const imagesSnapshot = await getDocs(imagesQuery);
      const images = imagesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MediaItem[];
      
      // Get videos
      const videosRef = collection(db, COLLECTIONS.ACTIVITY_VIDEOS);
      const videosQuery = query(
        videosRef,
        where('activityId', '==', activityId),
        orderBy('uploadedAt', 'desc')
      );
      const videosSnapshot = await getDocs(videosQuery);
      const videos = videosSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MediaItem[];
      
      return [...images, ...videos];
    } catch (error) {
      console.error('Error fetching media for activity:', error);
      // Return empty array instead of throwing for better UX
      return [];
    }
  },

  // Get media count for activity
  async getMediaCountForActivity(activityId: string): Promise<number> {
    try {
      const media = await this.getMediaForActivity(activityId);
      return media.length;
    } catch (error) {
      console.error('Error getting media count:', error);
      return 0;
    }
  },

  // Get recent media for activity (limit results)
  async getRecentMediaForActivity(activityId: string, limit: number = 10): Promise<MediaItem[]> {
    try {
      const imagesRef = collection(db, COLLECTIONS.ACTIVITY_IMAGES);
      const imagesQuery = query(
        imagesRef,
        where('activityId', '==', activityId),
        orderBy('uploadedAt', 'desc')
      );
      const imagesSnapshot = await getDocs(imagesQuery);
      const images = imagesSnapshot.docs.slice(0, limit).map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MediaItem[];
      
      const videosRef = collection(db, COLLECTIONS.ACTIVITY_VIDEOS);
      const videosQuery = query(
        videosRef,
        where('activityId', '==', activityId),
        orderBy('uploadedAt', 'desc')
      );
      const videosSnapshot = await getDocs(videosQuery);
      const videos = videosSnapshot.docs.slice(0, limit).map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MediaItem[];
      
      return [...images, ...videos];
    } catch (error) {
      console.error('Error fetching recent media:', error);
      return [];
    }
  },

  // Delete media
  async deleteMedia(mediaId: string, type: 'image' | 'video'): Promise<void> {
    try {
      // Get media document to get storage path
      const collectionName = type === 'image' 
        ? COLLECTIONS.ACTIVITY_IMAGES 
        : COLLECTIONS.ACTIVITY_VIDEOS;
      
      const mediaRef = doc(db, collectionName, mediaId);
      const mediaDoc = await getDoc(mediaRef);
      
      if (mediaDoc.exists()) {
        const mediaData = mediaDoc.data();
        
        // Delete from storage
        if (mediaData.storagePath) {
          const storageRef = ref(storage, mediaData.storagePath);
          await deleteObject(storageRef).catch(console.error);
        }
        
        // Delete from Firestore
        await deleteDoc(mediaRef);
      }
    } catch (error) {
      console.error('Error deleting media:', error);
      throw error;
    }
  },

  // Delete all media for an activity
  async deleteAllMediaForActivity(activityId: string): Promise<void> {
    try {
      // Get all images for activity
      const imagesRef = collection(db, COLLECTIONS.ACTIVITY_IMAGES);
      const imagesQuery = query(imagesRef, where('activityId', '==', activityId));
      const imagesSnapshot = await getDocs(imagesQuery);
      
      // Delete each image
      for (const imageDoc of imagesSnapshot.docs) {
        const imageData = imageDoc.data();
        if (imageData.storagePath) {
          const storageRef = ref(storage, imageData.storagePath);
          await deleteObject(storageRef).catch(console.error);
        }
        await deleteDoc(doc(db, COLLECTIONS.ACTIVITY_IMAGES, imageDoc.id));
      }
      
      // Get all videos for activity
      const videosRef = collection(db, COLLECTIONS.ACTIVITY_VIDEOS);
      const videosQuery = query(videosRef, where('activityId', '==', activityId));
      const videosSnapshot = await getDocs(videosQuery);
      
      // Delete each video
      for (const videoDoc of videosSnapshot.docs) {
        const videoData = videoDoc.data();
        if (videoData.storagePath) {
          const storageRef = ref(storage, videoData.storagePath);
          await deleteObject(storageRef).catch(console.error);
        }
        await deleteDoc(doc(db, COLLECTIONS.ACTIVITY_VIDEOS, videoDoc.id));
      }
    } catch (error) {
      console.error('Error deleting activity media:', error);
      throw error;
    }
  },

  // Get media by type
  async getMediaByType(activityId: string, type: 'image' | 'video'): Promise<MediaItem[]> {
    try {
      const collectionName = type === 'image' 
        ? COLLECTIONS.ACTIVITY_IMAGES 
        : COLLECTIONS.ACTIVITY_VIDEOS;
      
      const mediaRef = collection(db, collectionName);
      const mediaQuery = query(
        mediaRef,
        where('activityId', '==', activityId),
        orderBy('uploadedAt', 'desc')
      );
      const snapshot = await getDocs(mediaQuery);
      
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MediaItem[];
    } catch (error) {
      console.error('Error fetching media by type:', error);
      return [];
    }
  },

  // Get media by IDs
  async getMediaByIds(mediaIds: string[], type: 'image' | 'video'): Promise<MediaItem[]> {
    try {
      const collectionName = type === 'image' 
        ? COLLECTIONS.ACTIVITY_IMAGES 
        : COLLECTIONS.ACTIVITY_VIDEOS;
      
      const mediaItems: MediaItem[] = [];
      
      for (const mediaId of mediaIds) {
        const mediaRef = doc(db, collectionName, mediaId);
        const mediaDoc = await getDoc(mediaRef);
        
        if (mediaDoc.exists()) {
          mediaItems.push({
            id: mediaDoc.id,
            ...mediaDoc.data()
          } as MediaItem);
        }
      }
      
      return mediaItems;
    } catch (error) {
      console.error('Error fetching media by IDs:', error);
      return [];
    }
  }
};

// Initial setup function to create activities matching your services
export async function setupInitialActivities() {
  const initialActivities = [
    {
      name: "Strength Training",
      description: "Build muscle and increase power with our expert-guided strength programs",
      category: "fitness"
    },
    {
      name: "Cardio Zone",
      description: "Experience peak performance with our state-of-the-art cardio equipment",
      category: "fitness"
    },
    {
      name: "Gym Results",
      description: "Boost your gym performance with targeted massage and recovery programs",
      category: "recovery"
    },
    {
      name: "Personal Training",
      description: "Experience one-on-one sessions tailored to your specific fitness goals",
      category: "training"
    },
    {
      name: "Cardio Functional Training",
      description: "Relax and find your balance with our rejuvenating functional training",
      category: "fitness"
    },
    {
      name: "Nutrition Consulting",
      description: "Fuel your body the right way with personalized nutrition plans",
      category: "nutrition"
    },
    {
      name: "Cricket Matches/Events",
      description: "Unleash your cricket spirit and witness the game's true glory",
      category: "sports"
    },
    {
      name: "Football Matches/Events",
      description: "Step onto the field with courage and determination",
      category: "sports"
    },
    {
      name: "Trekking Events",
      description: "Embark on an unforgettable adventure with our guided trekking programs",
      category: "outdoor"
    }
  ];

  try {
    const existingActivities = await ActivityService.getAllActivities();
    
    if (existingActivities.length === 0) {
      console.log('Creating initial activities...');
      await ActivityService.createInitialActivities(initialActivities);
      console.log('Initial activities created successfully');
    } else {
      console.log('Activities already exist in Firebase');
    }
  } catch (error) {
    console.error('Error setting up initial activities:', error);
  }
}

// Helper function to get activity ID by name (for your services integration)
export async function getActivityIdByName(activityName: string): Promise<string | null> {
  try {
    const activity = await ActivityService.getActivityByName(activityName);
    return activity?.id || null;
  } catch (error) {
    console.error('Error getting activity ID by name:', error);
    return null;
  }
}

// Export all services and types
export default {
  db,
  storage,
  ActivityService,
  MediaService,
  setupInitialActivities,
  getActivityIdByName
};