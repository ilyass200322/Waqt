import React, { useEffect, useCallback, useMemo } from 'react';
import { FlatList, RefreshControl, SafeAreaView, Text, View, StyleSheet, ActivityIndicator } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { useCampaignStore } from '../../store/campaign.store';
import { COLORS, SPACING, FONTS, BORDER_RADIUS, SHADOWS } from '../../utils/theme';
import CampaignCard from '../../components/CampaignCard';
import { Campaign } from '../../types/models';
import { CampaignStackParamList } from '../../navigation/AppNavigator';
import { Ionicons } from '@expo/vector-icons';

type NavProp = NativeStackNavigationProp<CampaignStackParamList, 'CampaignList'>;

const CampaignListScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { campaigns, loadCampaigns, isLoading } = useCampaignStore();

  useEffect(() => {
    loadCampaigns();
  }, [loadCampaigns]);

  const handleRefresh = useCallback(() => {
    loadCampaigns();
  }, [loadCampaigns]);

  const handleCardPress = useCallback((campaignId: string) => {
    navigation.navigate('CampaignDetail', { campaignId });
  }, [navigation]);

  const renderItem = useCallback(({ item }: { item: Campaign }) => (
    <CampaignCard
      campaign={item}
      onPress={() => handleCardPress(item.id)}
    />
  ), [handleCardPress]);

  const keyExtractor = useCallback((item: Campaign) => item.id, []);

  const ListHeaderComponent = useMemo(() => (
    <View style={styles.headerContainer}>
      <View style={styles.headerCard}>
        <View style={styles.headerIconContainer}>
          <Ionicons name="heart" size={28} color={COLORS.primary} />
        </View>
        <Text style={styles.headerTitle}>
          Campagnes Solidaires
        </Text>
        <Text style={styles.headerSubtitle}>
          🌟 Découvrez les campagnes actives et participez selon vos moyens pour faire la différence
        </Text>
      </View>
    </View>
  ), []);

  const ListEmptyComponent = useMemo(() => (
    <View style={styles.emptyContainer}>
      <Ionicons name="heart-outline" size={64} color={COLORS.textTertiary} />
      <Text style={styles.emptyTitle}>Aucune campagne</Text>
      <Text style={styles.emptySubtitle}>
        Il n'y a pas de campagnes disponibles pour le moment.
      </Text>
    </View>
  ), []);

  const ListFooterComponent = useMemo(() => (
    campaigns.length > 0 ? <View style={styles.footer} /> : null
  ), [campaigns.length]);

  if (isLoading && campaigns.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Chargement des campagnes...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        contentContainerStyle={styles.listContent}
        data={campaigns}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={handleRefresh}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={ListEmptyComponent}
        ListFooterComponent={ListFooterComponent}
        initialNumToRender={10}
        maxToRenderPerBatch={5}
        windowSize={10}
        removeClippedSubviews={true}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    padding: SPACING.m,
    paddingBottom: SPACING.xl,
  },
  headerContainer: {
    marginBottom: SPACING.l,
    paddingHorizontal: SPACING.xs,
  },
  headerCard: {
    backgroundColor: COLORS.primary + '08',
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.l,
    borderWidth: 1,
    borderColor: COLORS.primary + '20',
  },
  headerIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.m,
    ...SHADOWS.small,
  },
  headerTitle: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  headerSubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
  },
  emptyTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginTop: SPACING.l,
    marginBottom: SPACING.s,
  },
  emptySubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: SPACING.m,
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
  },
  footer: {
    height: SPACING.xl,
  },
});

export default CampaignListScreen;


