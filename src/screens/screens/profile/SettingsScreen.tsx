import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, View, Pressable, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING } from '../../utils/theme';
import { Ionicons } from '@expo/vector-icons';

const SettingsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState(true);
  const [location, setLocation] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView contentContainerStyle={{ padding: SPACING.l }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.xl }}>
          <Pressable onPress={() => navigation.goBack()} style={{ marginRight: SPACING.m }}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </Pressable>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: COLORS.text }}>
            Paramètres
          </Text>
        </View>

        <View style={{ marginBottom: SPACING.xl }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.m }}>
            Notifications
          </Text>
          <View style={{ backgroundColor: COLORS.surface, borderRadius: 8, padding: SPACING.m, marginBottom: SPACING.m }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="notifications-outline" size={20} color={COLORS.primary} />
                <Text style={{ fontSize: 16, color: COLORS.text, marginLeft: SPACING.m }}>
                  Notifications push
                </Text>
              </View>
              <Switch value={notifications} onValueChange={setNotifications} />
            </View>
            <Text style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: SPACING.s }}>
              Recevoir des notifications sur les nouvelles campagnes
            </Text>
          </View>
        </View>

        <View style={{ marginBottom: SPACING.xl }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.m }}>
            Localisation
          </Text>
          <View style={{ backgroundColor: COLORS.surface, borderRadius: 8, padding: SPACING.m, marginBottom: SPACING.m }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="location-outline" size={20} color={COLORS.primary} />
                <Text style={{ fontSize: 16, color: COLORS.text, marginLeft: SPACING.m }}>
                  Accès à la localisation
                </Text>
              </View>
              <Switch value={location} onValueChange={setLocation} />
            </View>
            <Text style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: SPACING.s }}>
              Permettre l'accès à votre position pour trouver les campagnes proches
            </Text>
          </View>
        </View>

        <View style={{ marginBottom: SPACING.xl }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.m }}>
            Apparence
          </Text>
          <View style={{ backgroundColor: COLORS.surface, borderRadius: 8, padding: SPACING.m, marginBottom: SPACING.m }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="moon-outline" size={20} color={COLORS.primary} />
                <Text style={{ fontSize: 16, color: COLORS.text, marginLeft: SPACING.m }}>
                  Mode sombre
                </Text>
              </View>
              <Switch value={darkMode} onValueChange={setDarkMode} />
            </View>
            <Text style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: SPACING.s }}>
              Basculer entre le mode clair et sombre
            </Text>
          </View>
        </View>

        <View style={{ marginBottom: SPACING.xl }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.m }}>
            Compte
          </Text>
          <Pressable style={{ backgroundColor: COLORS.surface, borderRadius: 8, padding: SPACING.m, marginBottom: SPACING.m }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="person-outline" size={20} color={COLORS.primary} />
                <Text style={{ fontSize: 16, color: COLORS.text, marginLeft: SPACING.m }}>
                  Modifier le profil
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
            </View>
          </Pressable>

          <Pressable style={{ backgroundColor: COLORS.surface, borderRadius: 8, padding: SPACING.m, marginBottom: SPACING.m }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="shield-outline" size={20} color={COLORS.primary} />
                <Text style={{ fontSize: 16, color: COLORS.text, marginLeft: SPACING.m }}>
                  Confidentialité
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
            </View>
          </Pressable>
        </View>

        <View style={{ marginBottom: SPACING.xl }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.m }}>
            Support
          </Text>
          <Pressable style={{ backgroundColor: COLORS.surface, borderRadius: 8, padding: SPACING.m, marginBottom: SPACING.m }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="mail-outline" size={20} color={COLORS.primary} />
                <Text style={{ fontSize: 16, color: COLORS.text, marginLeft: SPACING.m }}>
                  Contactez-nous
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;