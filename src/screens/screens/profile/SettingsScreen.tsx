import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, View, Pressable, Switch, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SPACING, FONTS, BORDER_RADIUS } from '../../utils/theme';
import { useTheme } from '../../utils/useTheme';
import { useThemeStore } from '../../store/theme.store';
import { Ionicons } from '@expo/vector-icons';

const SettingsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { colors, shadows } = useTheme();
  const { isDarkMode, setDarkMode } = useThemeStore();
  const [notifications, setNotifications] = useState(true);
  const [location, setLocation] = useState(true);

  const styles = createStyles(colors, shadows);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Paramètres</Text>
            <Text style={styles.headerSubtitle}>Gérez vos préférences</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.settingCard}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.primary + '15' }]}>
                  <Ionicons name="notifications" size={22} color={colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>Notifications push</Text>
                  <Text style={styles.settingDescription}>
                    Recevoir des notifications sur les nouvelles campagnes
                  </Text>
                </View>
              </View>
              <Switch 
                value={notifications} 
                onValueChange={setNotifications}
                trackColor={{ false: colors.border, true: colors.primary + '50' }}
                thumbColor={notifications ? colors.primary : colors.textTertiary}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Localisation</Text>
          <View style={styles.settingCard}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.success + '15' }]}>
                  <Ionicons name="location" size={22} color={colors.success} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>Accès à la localisation</Text>
                  <Text style={styles.settingDescription}>
                    Trouver les campagnes proches de vous
                  </Text>
                </View>
              </View>
              <Switch 
                value={location} 
                onValueChange={setLocation}
                trackColor={{ false: colors.border, true: colors.success + '50' }}
                thumbColor={location ? colors.success : colors.textTertiary}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Apparence</Text>
          <View style={[styles.settingCard, styles.featuredCard]}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.accent + '20' }]}>
                  <Ionicons name={isDarkMode ? "moon" : "sunny"} size={22} color={colors.accent} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>Mode sombre</Text>
                  <Text style={styles.settingDescription}>
                    {isDarkMode ? 'Thème sombre activé' : 'Basculer vers le thème sombre'}
                  </Text>
                </View>
              </View>
              <Switch 
                value={isDarkMode} 
                onValueChange={setDarkMode}
                trackColor={{ false: colors.border, true: colors.primary + '50' }}
                thumbColor={isDarkMode ? colors.primary : colors.textTertiary}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Compte</Text>
          <Pressable style={styles.settingCard}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.primary + '15' }]}>
                  <Ionicons name="person" size={22} color={colors.primary} />
                </View>
                <Text style={styles.settingTitle}>Modifier le profil</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </View>
          </Pressable>

          <Pressable style={styles.settingCard}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.success + '15' }]}>
                  <Ionicons name="shield-checkmark" size={22} color={colors.success} />
                </View>
                <Text style={styles.settingTitle}>Confidentialité</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </View>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <Pressable style={styles.settingCard}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.accent + '15' }]}>
                  <Ionicons name="mail" size={22} color={colors.accent} />
                </View>
                <Text style={styles.settingTitle}>Contactez-nous</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const createStyles = (colors: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: SPACING.l,
    paddingBottom: SPACING.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xl,
    paddingBottom: SPACING.m,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  backButton: {
    marginRight: SPACING.m,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    color: colors.text,
    marginBottom: SPACING.xs / 2,
  },
  headerSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: colors.textSecondary,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: colors.text,
    marginBottom: SPACING.m,
  },
  settingCard: {
    backgroundColor: colors.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.m,
    marginBottom: SPACING.m,
    ...shadows.small,
  },
  featuredCard: {
    borderWidth: 1.5,
    borderColor: colors.primary + '30',
    backgroundColor: colors.primary + '08',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.m,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: colors.text,
    marginBottom: SPACING.xs / 2,
  },
  settingDescription: {
    fontSize: FONTS.sizes.xs,
    color: colors.textSecondary,
    lineHeight: 18,
  },
});

export default SettingsScreen;