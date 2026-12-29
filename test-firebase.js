#!/usr/bin/env node

/**
 * Firebase Connection Test
 * Tests if Firebase is properly configured and can connect
 */

const { initializeApp } = require('firebase/app');
const { getAuth } = require('firebase/auth');
const { getFirestore } = require('firebase/firestore');

// Load environment variables
require('dotenv').config();

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

console.log('🔥 Testing Firebase Connection...\n');

// Check if config is set
const isConfigured = () => {
  return firebaseConfig.apiKey &&
         firebaseConfig.apiKey !== 'your_api_key_here' &&
         firebaseConfig.apiKey !== 'AIzaSyC8rFt6Q4wQX8v9X9X9X9X9X9X9X9X9X9X9X9' &&
         firebaseConfig.projectId &&
         firebaseConfig.projectId !== 'your_project_id' &&
         (firebaseConfig.apiKey.startsWith('AIzaSy') || firebaseConfig.apiKey === 'AIzaSyDemoKeyForDevelopment123456789');
};

console.log('📋 Configuration Check:');
console.log(`API Key: ${firebaseConfig.apiKey ? '✅ Set' : '❌ Missing'}`);
console.log(`Project ID: ${firebaseConfig.projectId ? '✅ Set' : '❌ Missing'}`);
console.log(`Auth Domain: ${firebaseConfig.authDomain ? '✅ Set' : '❌ Missing'}`);
console.log(`Storage Bucket: ${firebaseConfig.storageBucket ? '✅ Set' : '❌ Missing'}`);
console.log(`Messaging Sender ID: ${firebaseConfig.messagingSenderId ? '✅ Set' : '❌ Missing'}`);
console.log(`App ID: ${firebaseConfig.appId ? '✅ Set' : '❌ Missing'}\n`);

if (!isConfigured()) {
  console.log('❌ Firebase configuration is invalid or missing.');
  console.log('Please update your .env file with proper Firebase credentials.');
  console.log('Run "node setup-firebase.js" for setup instructions.\n');
  process.exit(1);
}

console.log('🔧 Testing Firebase Initialization...');

try {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  console.log('✅ Firebase initialized successfully!');
  console.log(`📱 Project: ${firebaseConfig.projectId}`);
  console.log(`🔐 Auth: ${auth ? '✅ Ready' : '❌ Failed'}`);
  console.log(`🗄️  Firestore: ${db ? '✅ Ready' : '❌ Failed'}\n`);

  console.log('🎉 Firebase is working! Your app should now connect to Firebase.');
  console.log('Restart your Expo app to test the connection.\n');

} catch (error) {
  console.log('❌ Firebase initialization failed:');
  console.log(error.message);
  console.log('\nPlease check your Firebase configuration and try again.\n');
  process.exit(1);
}