import React from 'react';
import { SafeAreaView, ScrollView, Text, View, Pressable, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/auth.store';
import { COLORS, SPACING } from '../../utils/theme';
import { Ionicons } from '@expo/vector-icons';

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user, logout, clearPersistedUser } = useAuthStore();

  if (!user) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView contentContainerStyle={{ padding: SPACING.l }}>
        <View style={{ alignItems: 'center', marginBottom: SPACING.xl }}>
          <Image
            source={{ uri: user.avatar }}
            style={{ width: 120, height: 120, borderRadius: 60, marginBottom: SPACING.m }}
          />
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.s }}>
            {user.name}
          </Text>
          <Text style={{ fontSize: 16, color: COLORS.textSecondary, marginBottom: SPACING.s }}>
            {user.email}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name={user.isCreator ? "star" : "heart"} size={16} color={COLORS.primary} />
            <Text style={{ fontSize: 14, color: COLORS.textSecondary, marginLeft: SPACING.s }}>
              {user.isCreator ? 'Créateur de campagnes' : 'Contributeur actif'}
            </Text>
          </View>
        </View>

        <View style={{ marginBottom: SPACING.xl }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('History')}
            style={{ flexDirection: 'row', alignItems: 'center', padding: SPACING.m, backgroundColor: COLORS.surface, borderRadius: 8, marginBottom: SPACING.m }}
          >
            <Ionicons name="time-outline" size={24} color={COLORS.primary} />
            <Text style={{ fontSize: 16, color: COLORS.text, marginLeft: SPACING.m }}>Historique des contributions</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Settings')}
            style={{ flexDirection: 'row', alignItems: 'center', padding: SPACING.m, backgroundColor: COLORS.surface, borderRadius: 8, marginBottom: SPACING.m }}
          >
            <Ionicons name="settings-outline" size={24} color={COLORS.primary} />
            <Text style={{ fontSize: 16, color: COLORS.text, marginLeft: SPACING.m }}>Paramètres</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Help')}
            style={{ flexDirection: 'row', alignItems: 'center', padding: SPACING.m, backgroundColor: COLORS.surface, borderRadius: 8, marginBottom: SPACING.m }}
          >
            <Ionicons name="help-circle-outline" size={24} color={COLORS.primary} />
            <Text style={{ fontSize: 16, color: COLORS.text, marginLeft: SPACING.m }}>Aide & Support</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>
        </View>

        <Pressable
          onPress={() => {
            clearPersistedUser();
            logout();
          }}
          style={{
            backgroundColor: COLORS.accent,
            paddingVertical: SPACING.m,
            borderRadius: 8,
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
            marginBottom: SPACING.m,
          }}
        >
          <Ionicons name="refresh-outline" size={20} color="white" />
          <Text style={{ color: 'white', fontWeight: '600', marginLeft: SPACING.m }}>Réinitialiser la session (Debug)</Text>
        </Pressable>

        <Pressable
          onPress={logout}
          style={{
            backgroundColor: COLORS.error,
            paddingVertical: SPACING.l,
            borderRadius: 8,
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="log-out-outline" size={20} color="white" />
          <Text style={{ color: 'white', fontWeight: '600', marginLeft: SPACING.m }}>Se déconnecter</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;