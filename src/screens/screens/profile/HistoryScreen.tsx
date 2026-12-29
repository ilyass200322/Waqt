import React, { useEffect, useMemo } from 'react';
import { SafeAreaView, ScrollView, Text, View, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCampaignStore } from '../../store/campaign.store';
import { useAuthStore } from '../../store/auth.store';
import { COLORS, SPACING, FONTS, BORDER_RADIUS, SHADOWS } from '../../utils/theme';
import { Ionicons } from '@expo/vector-icons';
import { formatDate } from '../../utils/helpers';

const HistoryScreen: React.FC = () => {
  const navigation = useNavigation();
  const { campaigns, myEngagements, loadUserEngagements } = useCampaignStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (user?.id) {
      loadUserEngagements(user.id);
    }
  }, [user?.id, loadUserEngagements]);

  const historyItems = useMemo(() => {
    if (!myEngagements.length) return [];

    return myEngagements.map((engagement) => {
      const campaign = campaigns.find((c) => c.id === engagement.campaignId);
      const need = campaign?.needs.find((n) => n.id === engagement.needId);

      if (!campaign || !need) return null;

      const actionText = 
        need.type === 'volunteer'
          ? `Participation en tant que bénévole`
          : need.type === 'financial'
          ? `Contribution financière`
          : `Contribution de ${engagement.quantity} ${need.unit || 'unités'} - ${need.title}`;

      return {
        id: engagement.id,
        campaignTitle: campaign.title,
        action: actionText,
        date: engagement.date,
        status: engagement.status,
        campaign,
        need,
      };
    }).filter((item) => item !== null).sort((a, b) => 
      new Date(b!.date).getTime() - new Date(a!.date).getTime()
    );
  }, [myEngagements, campaigns]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Historique des contributions</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {historyItems.length > 0 ? (
          historyItems.map((item) => (
            <View key={item.id} style={styles.historyCard}>
              <View style={styles.cardHeader}>
                <View style={styles.iconContainer}>
                  <Ionicons 
                    name={item.status === 'confirmed' ? 'checkmark-circle' : 'time-outline'} 
                    size={24} 
                    color={item.status === 'confirmed' ? COLORS.success : COLORS.primary} 
                  />
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.campaignTitle}>{item.campaignTitle}</Text>
                  <Text style={styles.actionText}>{item.action}</Text>
                </View>
              </View>
              <View style={styles.cardFooter}>
                <View style={styles.dateContainer}>
                  <Ionicons name="calendar-outline" size={14} color={COLORS.textSecondary} />
                  <Text style={styles.dateText}>
                    {formatDate(item.date)}
                  </Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  item.status === 'confirmed' && styles.statusBadgeConfirmed
                ]}>
                  <Text style={[
                    styles.statusText,
                    item.status === 'confirmed' && styles.statusTextConfirmed
                  ]}>
                    {item.status === 'confirmed' ? 'Confirmé' : 'En attente'}
                  </Text>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconContainer}>
              <Ionicons name="heart-outline" size={80} color={COLORS.textTertiary} />
            </View>
            <Text style={styles.emptyTitle}>Aucune contribution</Text>
            <Text style={styles.emptySubtitle}>
              Vous n'avez pas encore participé à une campagne.{'\n'}
              Commencez à aider les campagnes solidaires !
            </Text>
            <Pressable 
              style={styles.emptyButton}
              onPress={() => navigation.navigate('MainTabs' as never, { screen: 'Campaigns' } as never)}
            >
              <Ionicons name="heart" size={18} color="white" />
              <Text style={styles.emptyButtonText}>Découvrir les campagnes</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.l,
    paddingVertical: SPACING.m,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  backButton: {
    marginRight: SPACING.m,
  },
  headerTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
  },
  scrollContent: {
    padding: SPACING.m,
    paddingBottom: SPACING.xl,
  },
  historyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.m,
    marginBottom: SPACING.m,
    ...SHADOWS.card,
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: SPACING.m,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.m,
  },
  cardContent: {
    flex: 1,
  },
  campaignTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  actionText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary,
    fontWeight: FONTS.weights.medium,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.m,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  statusBadge: {
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.background,
  },
  statusBadgeConfirmed: {
    backgroundColor: COLORS.successLight + '20',
  },
  statusText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.primary,
    fontWeight: FONTS.weights.semibold,
  },
  statusTextConfirmed: {
    color: COLORS.success,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primary + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.l,
  },
  emptyTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.s,
  },
  emptySubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: SPACING.xl,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.l,
    paddingVertical: SPACING.m,
    borderRadius: BORDER_RADIUS.full,
    gap: SPACING.s,
  },
  emptyButtonText: {
    color: 'white',
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
  },
});

export default HistoryScreen;