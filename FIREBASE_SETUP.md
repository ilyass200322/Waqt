# Firebase Setup Guide

## 🚀 Setting up Firebase for Waqt Lkhair App

Your app now uses Firebase for data persistence! Follow these steps to get it working:

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: `waqt-lkhair`
4. Enable Google Analytics (optional but recommended)
5. Choose your Google Analytics account
6. Click "Create project"

### 2. Enable Authentication

1. In your Firebase project, go to **Authentication** in the left sidebar
2. Click on the **Sign-in method** tab
3. Enable **Email/Password** authentication
4. (Optional) Enable other sign-in methods like Google, Facebook, etc.

### 3. Set up Firestore Database

1. Go to **Firestore Database** in the left sidebar
2. Click **Create database**
3. Choose **Start in test mode** (you can change security rules later)
4. Select a location for your database (choose one close to your users)
5. Click **Done**

### 4. Get Firebase Configuration

1. Go to **Project settings** (gear icon in the left sidebar)
2. Scroll down to "Your apps" section
3. Click the web icon (`</>`) to add a web app
4. Enter app nickname: `waqt-lkhair-web`
5. **Don't check** "Also set up Firebase Hosting"
6. Click **Register app**
7. Copy the config object (you'll need these values for the next step)

### 5. Configure Environment Variables

1. Open the `.env` file in your project root
2. Replace the placeholder values with your Firebase config:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key_here
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 6. Test the Setup

1. Run your app: `npx expo start`
2. Try registering a new account
3. Create a campaign
4. Check your Firebase console to see if data is being saved

### 7. Security Rules (Important!)

For production, update your Firestore security rules:

1. Go to **Firestore Database** > **Rules**
2. Replace the test rules with something like:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read and write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Campaigns are readable by everyone, writable by authenticated users
    match /campaigns/{campaignId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update: if request.auth != null && resource.data.creatorId == request.auth.uid;
    }

    // Engagements are personal
    match /engagements/{engagementId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

### 8. Optional: Enable Firebase Hosting

If you want to deploy a web version:

1. Go to **Hosting** in the left sidebar
2. Click **Get started**
3. Follow the instructions to deploy your web app

## 🔧 Troubleshooting

### App won't start after Firebase setup:
- Make sure all environment variables are set correctly
- Check that your Firebase project is active
- Verify that Firestore is enabled

### Authentication not working:
- Check that Email/Password authentication is enabled
- Verify your Firebase config values

### Data not saving:
- Check Firestore security rules
- Look at browser console for error messages
- Verify network connectivity

### Build issues:
- Clear Expo cache: `npx expo start --clear`
- Reinstall dependencies: `npm install`

## 📱 Features Now Available

With Firebase integrated, your app now supports:
- ✅ User registration and login
- ✅ Persistent campaign data
- ✅ Real-time data synchronization
- ✅ User engagement tracking
- ✅ Secure data storage

Happy coding! 🎉