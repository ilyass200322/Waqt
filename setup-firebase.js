#!/usr/bin/env node

/**
 * Firebase Setup Script for Waqt Lkhair App
 *
 * This script helps you set up Firebase for your React Native Expo app.
 * Follow these steps:
 *
 * 1. Go to https://console.firebase.google.com/
 * 2. Create a new project called "waqt-lkhair"
 * 3. Enable Authentication with Email/Password provider
 * 4. Enable Firestore Database
 * 5. Get your Firebase config from Project Settings > General > Your apps
 * 6. Update the .env file with your real Firebase credentials
 * 7. Run this script to test the connection
 */

const fs = require('fs');
const path = require('path');

console.log('🔥 Firebase Setup for Waqt Lkhair App');
console.log('=====================================\n');

console.log('📋 SETUP STEPS:');
console.log('1. Go to https://console.firebase.google.com/');
console.log('2. Create a new project called "waqt-lkhair"');
console.log('3. Enable Authentication:');
console.log('   - Go to Authentication > Sign-in method');
console.log('   - Enable "Email/Password" provider');
console.log('4. Enable Firestore Database:');
console.log('   - Go to Firestore Database > Create database');
console.log('   - Choose "Start in test mode" for development');
console.log('5. Get your config:');
console.log('   - Go to Project Settings > General > Your apps');
console.log('   - Click "Add app" > Web app (</>)');
console.log('   - Copy the firebaseConfig object');
console.log('6. Update your .env file with the real values\n');

console.log('📝 UPDATE YOUR .env FILE:');
console.log('Replace the placeholder values in .env with your real Firebase config:\n');

console.log('EXPO_PUBLIC_FIREBASE_API_KEY=your_actual_api_key_here');
console.log('EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com');
console.log('EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id');
console.log('EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com');
console.log('EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id');
console.log('EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id\n');

console.log('🧪 TESTING:');
console.log('After updating .env, restart your app to test Firebase connection.');
console.log('You should see "Firebase configured successfully" in the console.\n');

console.log('⚠️  DEVELOPMENT MODE:');
console.log('For development/testing, you can use the demo credentials already in .env');
console.log('But they won\'t persist data to a real Firebase database.\n');

console.log('🚀 PRODUCTION:');
console.log('For production, always use real Firebase credentials.');
console.log('Update Firestore security rules and Authentication settings as needed.\n');

console.log('📚 RESOURCES:');
console.log('- Firebase Console: https://console.firebase.google.com/');
console.log('- Firebase Docs: https://firebase.google.com/docs');
console.log('- Expo Firebase: https://docs.expo.dev/guides/using-firebase/\n');

console.log('✅ Setup complete! Update your .env file and restart the app.');