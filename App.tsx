import React, { useEffect } from 'react';
import * as Sentry from '@sentry/react-native';
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';
import AuthNavigator from './src/screens/navigation/AuthNavigator';
import AppNavigator from './src/screens/navigation/AppNavigator';
import { useAuthStore } from './src/screens/store/auth.store';
import { registerForPushNotificationsAsync } from './src/screens/services/notification.service';

const navigationIntegration = Sentry.reactNavigationIntegration();
const sentryDsn = process.env.EXPO_PUBLIC_SENTRY_DSN;

Sentry.init({
  dsn: sentryDsn,
  enabled: Boolean(sentryDsn),
  environment: __DEV__ ? 'development' : 'production',
  tracesSampleRate: __DEV__ ? 1.0 : 0.2,
  integrations: [navigationIntegration],
});

function App() {
  const { user, isLoading } = useAuthStore();
  const navigationRef = useNavigationContainerRef();

  useEffect(() => {
    // Only the opaque id is sent to Sentry, never the name or email.
    Sentry.setUser(user ? { id: user.id } : null);
  }, [user]);

  useEffect(() => {
    registerForPushNotificationsAsync();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => navigationIntegration.registerNavigationContainer(navigationRef)}
    >
      {user ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

export default Sentry.wrap(App);
