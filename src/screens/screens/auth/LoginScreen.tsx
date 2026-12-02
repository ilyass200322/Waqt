import React, { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View, Alert } from 'react-native';
import { useAuthStore } from '../../store/auth.store';
import { COLORS, SPACING } from '../../utils/theme';
import { Ionicons } from '@expo/vector-icons';

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('ahmed@example.com');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const { login, register, isLoading } = useAuthStore();

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    if (isRegistering && !name.trim()) {
      Alert.alert('Erreur', 'Veuillez saisir votre nom');
      return;
    }

    try {
      if (isRegistering) {
        await register(email.trim(), password.trim(), name.trim());
        Alert.alert('Succès', 'Compte créé avec succès!');
      } else {
        await login(email.trim(), password.trim());
      }
    } catch (error: any) {
      Alert.alert('Erreur', error.message || 'Une erreur est survenue');
    }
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
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: COLORS.primary + '20',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: SPACING.l,
            }}
          >
            <Ionicons name="heart" size={64} color={COLORS.primary} />
          </View>
          <Text
            style={{
              fontSize: 36,
              fontWeight: '700',
              color: COLORS.text,
              marginBottom: SPACING.xs,
            }}
          >
            Waqt Al Khayr
          </Text>
          <Text
            style={{
              fontSize: 18,
              color: COLORS.primary,
              fontWeight: '600',
              marginBottom: SPACING.s,
            }}
          >
            🌟 La solidarité en action
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: COLORS.textSecondary,
              textAlign: 'center',
              lineHeight: 24,
              paddingHorizontal: SPACING.m,
            }}
          >
            Rejoignez notre communauté pour créer un impact positif et aider ceux qui en ont besoin.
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

        {isRegistering && (
          <View style={{ marginBottom: SPACING.l }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: '600',
                color: COLORS.text,
                marginBottom: SPACING.s,
              }}
            >
              Nom complet
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 8, paddingHorizontal: SPACING.m }}>
              <Ionicons name="person-outline" size={20} color={COLORS.textSecondary} />
              <TextInput
                style={{
                  flex: 1,
                  padding: SPACING.m,
                  color: COLORS.text,
                }}
                placeholder="Votre nom complet"
                placeholderTextColor={COLORS.textSecondary}
                value={name}
                onChangeText={setName}
              />
            </View>
          </View>
        )}

        <View style={{ marginBottom: SPACING.l }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '600',
              color: COLORS.text,
              marginBottom: SPACING.s,
            }}
          >
            Mot de passe
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 8, paddingHorizontal: SPACING.m }}>
            <Ionicons name="lock-closed-outline" size={20} color={COLORS.textSecondary} />
            <TextInput
              style={{
                flex: 1,
                padding: SPACING.m,
                color: COLORS.text,
              }}
              placeholder="Votre mot de passe"
              placeholderTextColor={COLORS.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>
        </View>

        <Pressable
          onPress={handleSubmit}
          disabled={isLoading}
          style={{
            backgroundColor: isLoading ? COLORS.textSecondary : COLORS.primary,
            paddingVertical: SPACING.l,
            borderRadius: 8,
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
            marginBottom: SPACING.m,
          }}
        >
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <>
              <Ionicons name={isRegistering ? "person-add-outline" : "log-in-outline"} size={20} color="white" />
              <Text style={{ color: 'white', fontWeight: '600', marginLeft: SPACING.m }}>
                {isRegistering ? 'Créer un compte' : 'Se connecter'}
              </Text>
            </>
          )}
        </Pressable>

        <Pressable
          onPress={() => setIsRegistering(!isRegistering)}
          style={{ alignItems: 'center', marginBottom: SPACING.l }}
        >
          <Text style={{ color: COLORS.primary, fontSize: 14 }}>
            {isRegistering ? 'Déjà un compte ? Se connecter' : 'Pas de compte ? S\'inscrire'}
          </Text>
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


