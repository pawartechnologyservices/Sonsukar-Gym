import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { ref, listAll, getDownloadURL } from 'firebase/storage';
import { db, storage } from '@/lib/firebase';

export interface FirebaseService {
  id: string;
  title: string;
  description: string;
  images: string[];
  videos: string[];
}

export const useFirebaseServices = () => {
  const [services, setServices] = useState<FirebaseService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const servicesCollection = collection(db, 'services');
    
    // Real-time listener using onSnapshot
    const unsubscribe = onSnapshot(
      servicesCollection,
      async (snapshot) => {
        try {
          setLoading(true);
          
          const servicesData: FirebaseService[] = await Promise.all(
            snapshot.docs.map(async (doc) => {
              const data = doc.data();
              const serviceId = doc.id;
              
              // Fetch images from Firebase Storage for this service
              let images: string[] = [];
              let videos: string[] = [];
              
              try {
                const imagesRef = ref(storage, `services/${serviceId}/images`);
                const imagesList = await listAll(imagesRef);
                images = await Promise.all(
                  imagesList.items.map((item) => getDownloadURL(item))
                );
              } catch (e) {
                console.log(`No images folder for service: ${serviceId}`);
              }
              
              try {
                const videosRef = ref(storage, `services/${serviceId}/videos`);
                const videosList = await listAll(videosRef);
                videos = await Promise.all(
                  videosList.items.map((item) => getDownloadURL(item))
                );
              } catch (e) {
                console.log(`No videos folder for service: ${serviceId}`);
              }
              
              return {
                id: serviceId,
                title: data.title || serviceId,
                description: data.description || '',
                images: data.images || images,
                videos: data.videos || videos,
              };
            })
          );
          
          setServices(servicesData);
          setError(null);
        } catch (err) {
          console.error('Error processing services:', err);
          setError('Failed to process services from Firebase');
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        console.error('Error listening to services:', err);
        setError('Failed to connect to Firebase');
        setLoading(false);
      }
    );

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  return { services, loading, error };
};
