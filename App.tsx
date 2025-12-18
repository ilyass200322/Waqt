import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';
import AuthNavigator from './src/screens/navigation/AuthNavigator';
import AppNavigator from './src/screens/navigation/AppNavigator';
import { useAuthStore } from './src/screens/store/auth.store';
import { registerForPushNotificationsAsync } from './src/screens/services/notification.service';

export default function App() {
  const { user, isLoading, initializeAuth } = useAuthStore();

  useEffect(() => {
    registerForPushNotificationsAsync();
    initializeAuth(); // Initialize Firebase auth state listener
  }, [initializeAuth]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
