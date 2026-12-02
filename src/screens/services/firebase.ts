import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Check if Firebase config is properly set
const isFirebaseConfigured = () => {
  // For development, allow demo credentials or check for real Firebase keys
  const isRealKey = firebaseConfig.apiKey &&
                   firebaseConfig.apiKey.startsWith('AIzaSy') &&
                   firebaseConfig.apiKey.length > 30 &&
                   firebaseConfig.projectId &&
                   firebaseConfig.projectId !== 'your_project_id' &&
                   firebaseConfig.projectId !== 'waqt-lkhair-dev';

  const isDemoKey = firebaseConfig.apiKey === 'AIzaSyDemoKeyForDevelopment123456789';

  return isRealKey || isDemoKey;
};

// Initialize Firebase only if properly configured
let app, auth, db;
let isDevelopmentMode = false;

if (isFirebaseConfigured()) {
  // Check if we're using demo credentials
  if (firebaseConfig.apiKey === 'AIzaSyDemoKeyForDevelopment123456789') {
    isDevelopmentMode = true;
    console.log('🔧 Development mode: Using mock Firebase services');
    app = null;
    auth = null;
    db = null;
  } else {
    try {
      app = initializeApp(firebaseConfig);
      auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage)
      });
      db = getFirestore(app);
      console.log('✅ Firebase initialized successfully with real credentials');
    } catch (error) {
      console.warn('Firebase initialization failed:', error);
      isDevelopmentMode = true;
      app = null;
      auth = null;
      db = null;
    }
  }
} else {
  isDevelopmentMode = true;
  console.warn('Firebase not configured. Using development mode with mock data.');
  app = null;
  auth = null;
  db = null;
}

export { auth, db };
export const isFirebaseReady = !isDevelopmentMode && app !== null;
export const isDevelopment = isDevelopmentMode;
export default app;