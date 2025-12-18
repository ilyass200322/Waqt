import React, { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from 'react-native';
import { useAuthStore } from '../../store/auth.store';
import { COLORS, SPACING } from '../../utils/theme';
import { Ionicons } from '@expo/vector-icons';

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('ahmed@example.com');
  const { login, isLoading } = useAuthStore();

  const handleLogin = async () => {
    if (!email.trim()) return;
    await login(email.trim());
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View
        style={{
          flex: 1,
          padding: SPACING.l,
          justifyContent: 'center',
        }}
      >
        <View style={{ alignItems: 'center', marginBottom: SPACING.xl }}>
          <Ionicons name="hand-heart" size={64} color={COLORS.primary} />
          <Text
            style={{
              fontSize: 32,
              fontWeight: '700',
              color: COLORS.text,
              marginTop: SPACING.m,
              marginBottom: SPACING.s,
            }}
          >
            Waqt Al Khayr
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: COLORS.textSecondary,
              textAlign: 'center',
            }}
          >
            Connectez-vous pour rejoindre les campagnes solidaires et faire la différence.
          </Text>
        </View>

        <View style={{ marginBottom: SPACING.l }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '600',
              color: COLORS.text,
              marginBottom: SPACING.s,
            }}
          >
            Email
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 8, paddingHorizontal: SPACING.m }}>
            <Ionicons name="mail-outline" size={20} color={COLORS.textSecondary} />
            <TextInput
              style={{
                flex: 1,
                padding: SPACING.m,
                color: COLORS.text,
              }}
              placeholder="Votre email"
              placeholderTextColor={COLORS.textSecondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        <Pressable
          onPress={handleLogin}
          disabled={isLoading}
          style={{
            backgroundColor: isLoading ? COLORS.textSecondary : COLORS.primary,
            paddingVertical: SPACING.l,
            borderRadius: 8,
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
          }}
        >
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <>
              <Ionicons name="log-in-outline" size={20} color="white" />
              <Text style={{ color: 'white', fontWeight: '600', marginLeft: SPACING.m }}>
                Se connecter
              </Text>
            </>
          )}
        </Pressable>

        <Text
          style={{
            fontSize: 12,
            color: COLORS.textSecondary,
            textAlign: 'center',
            marginTop: SPACING.l,
          }}
        >
          En vous connectant, vous acceptez nos conditions d'utilisation.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;


