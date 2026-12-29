import React, { useMemo } from 'react';
import { SafeAreaView, ScrollView, Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/auth.store';
import { useCampaignStore } from '../../store/campaign.store';
import { SPACING, FONTS, BORDER_RADIUS } from '../../utils/theme';
import { useTheme } from '../../utils/useTheme';
import { Ionicons } from '@expo/vector-icons';

const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user } = useAuthStore();
  const { campaigns } = useCampaignStore();
  const { colors, shadows } = useTheme();

  const stats = useMemo(() => {
    const activeCampaigns = campaigns.filter(c => c.status === 'active');
    const totalContributions = campaigns.reduce((sum, c) => 
      sum + c.needs.reduce((nSum, n) => nSum + n.quantityFulfilled, 0), 0);
    return { activeCampaigns: activeCampaigns.length, totalContributions };
  }, [campaigns]);

  const handleCreateCampaign = () => {
    navigation.navigate('CreateCampaign' as never);
  };

  const styles = createStyles(colors, shadows);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerGradient}>
            <View style={styles.logoContainer}>
              <View style={styles.logoIcon}>
                <Ionicons name="hand-heart" size={32} color={colors.primary} />
              </View>
            </View>
            <Text style={styles.title}>Waqt Lkhair</Text>
            <Text style={styles.tagline}>🌟 Ensemble pour la solidarité</Text>
            <Text style={styles.subtitle}>
              Bienvenue, {user?.name || 'Utilisateur'}! 👋
            </Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: colors.primary + '15' }]}>
              <Ionicons name="heart" size={24} color={colors.primary} />
            </View>
            <Text style={styles.statValue}>{stats.activeCampaigns}</Text>
            <Text style={styles.statLabel}>Campagnes actives</Text>
          </View>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: colors.success + '15' }]}>
              <Ionicons name="checkmark-circle" size={24} color={colors.success} />
            </View>
            <Text style={styles.statValue}>{stats.totalContributions}</Text>
            <Text style={styles.statLabel}>Contributions</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={handleCreateCampaign}
          style={styles.createButton}
          activeOpacity={0.8}
        >
          <View style={[styles.createButtonGradient, { backgroundColor: colors.primary }]}>
            <View style={styles.createButtonContent}>
              <View style={styles.createButtonIcon}>
                <Ionicons name="heart" size={24} color="white" />
                <Ionicons name="add-circle" size={28} color="white" style={{ position: 'absolute', bottom: -4, right: -4 }} />
              </View>
              <View style={styles.createButtonTextContainer}>
                <Text style={styles.createButtonTitle}>Créer une campagne</Text>
                <Text style={styles.createButtonSubtitle}>
                  Lancez votre initiative solidaire
                </Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color="white" />
            </View>
          </View>
        </TouchableOpacity>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="time" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.sectionTitle}>Historique récent</Text>
          </View>
          <View style={styles.emptyHistory}>
            <View style={styles.emptyHistoryIconContainer}>
              <Ionicons name="heart-circle-outline" size={64} color={colors.primary} />
            </View>
            <Text style={styles.emptyHistoryText}>
              Aucune contribution récente
            </Text>
            <Text style={styles.emptyHistorySubtext}>
              Commencez à aider en participant à une campagne !
            </Text>
            <TouchableOpacity 
              style={styles.emptyHistoryButton}
              onPress={() => navigation.navigate('History' as never)}
            >
              <Ionicons name="arrow-forward" size={16} color={colors.primary} />
              <Text style={styles.emptyHistoryButtonText}>Voir l'historique complet</Text>
            </TouchableOpacity>
          </View>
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
    marginBottom: SPACING.xl,
  },
  headerGradient: {
    backgroundColor: colors.primary + '08',
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.l,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primary + '20',
  },
  logoContainer: {
    marginBottom: SPACING.m,
  },
  logoIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.medium,
  },
  title: {
    fontSize: FONTS.sizes.xxxl,
    fontWeight: FONTS.weights.bold,
    color: colors.text,
    marginBottom: SPACING.xs,
  },
  tagline: {
    fontSize: FONTS.sizes.md,
    color: colors.primary,
    fontWeight: FONTS.weights.semibold,
    marginBottom: SPACING.s,
  },
  subtitle: {
    fontSize: FONTS.sizes.lg,
    color: colors.textSecondary,
    marginTop: SPACING.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: SPACING.m,
    marginBottom: SPACING.l,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.m,
    alignItems: 'center',
    ...shadows.card,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.s,
  },
  statValue: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    color: colors.text,
    marginBottom: SPACING.xs,
  },
  statLabel: {
    fontSize: FONTS.sizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  createButton: {
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.l,
    overflow: 'hidden',
    ...shadows.medium,
  },
  createButtonGradient: {
    padding: SPACING.l,
  },
  createButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  createButtonIcon: {
    marginRight: SPACING.m,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  createButtonTextContainer: {
    flex: 1,
  },
  createButtonTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: 'white',
    marginBottom: SPACING.xs / 2,
  },
  createButtonSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: 'white',
    opacity: 0.9,
  },
  section: {
    backgroundColor: colors.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.l,
    ...shadows.card,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.m,
  },
  sectionIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.s,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: colors.text,
  },
  emptyHistory: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  emptyHistoryIconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primary + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.m,
  },
  emptyHistoryText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: colors.text,
    marginBottom: SPACING.xs,
  },
  emptyHistorySubtext: {
    fontSize: FONTS.sizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.m,
    paddingHorizontal: SPACING.m,
  },
  emptyHistoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.s,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.primary + '08',
  },
  emptyHistoryButtonText: {
    color: colors.primary,
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    marginLeft: SPACING.xs,
  },
});

export default HomeScreen;