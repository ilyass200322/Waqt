import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAuthStore } from './src/screens/store/auth.store';
import { useCampaignStore } from './src/screens/store/campaign.store';
import { useThemeStore } from './src/screens/store/theme.store';
import AppNavigator from './src/screens/navigation/AppNavigator';
import AuthNavigator from './src/screens/navigation/AuthNavigator';

export default function App() {
  const { user, initializeAuth } = useAuthStore();
  const { initializeStore } = useCampaignStore();
  const { isDarkMode } = useThemeStore();

  useEffect(() => {
    initializeAuth();
    initializeStore();
  }, [initializeAuth, initializeStore]);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style={isDarkMode ? "light" : "dark"} />
        {user ? <AppNavigator /> : <AuthNavigator />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
