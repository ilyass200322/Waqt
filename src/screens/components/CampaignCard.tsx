import React, { useMemo } from 'react';
import { Image, Pressable, Text, View, StyleSheet } from 'react-native';
import { Campaign } from '../types/models';
import { SPACING, BORDER_RADIUS, FONTS } from '../utils/theme';
import { useTheme } from '../utils/useTheme';
import { calculateProgress } from '../utils/helpers';
import ProgressBar from './ProgressBar';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  campaign: Campaign;
  onPress: () => void;
}

const CampaignCard: React.FC<Props> = ({ campaign, onPress }) => {
  const { colors, shadows } = useTheme();
  
  const { totalRequired, totalFulfilled, progress } = useMemo(() => {
    const required = campaign.needs.reduce((sum, n) => sum + n.quantityRequired, 0);
    const fulfilled = campaign.needs.reduce((sum, n) => sum + n.quantityFulfilled, 0);
    return {
      totalRequired: required,
      totalFulfilled: fulfilled,
      progress: calculateProgress(fulfilled, required),
    };
  }, [campaign.needs]);

  const progressPercentage = useMemo(() => Math.round(progress * 100), [progress]);
  const styles = createStyles(colors, shadows);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          opacity: pressed ? 0.95 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={styles.imageContainer}>
        {campaign.imageUrl ? (
          <Image
            source={{ uri: campaign.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Ionicons name="image-outline" size={48} color={colors.textTertiary} />
          </View>
        )}
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.title} numberOfLines={2}>
              {campaign.title}
            </Text>
          </View>
          {campaign.locationName && (
            <View style={styles.locationBadge}>
              <Ionicons name="location" size={12} color={colors.textSecondary} />
              <Text style={styles.locationText}>{campaign.locationName}</Text>
            </View>
          )}
        </View>
        
        <Text style={styles.description} numberOfLines={2}>
          {campaign.description}
        </Text>

        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Progression</Text>
            <Text style={styles.progressPercentage}>{progressPercentage}%</Text>
          </View>
          <ProgressBar progress={progress} height={8} />
          <Text style={styles.progressStats}>
            {totalFulfilled} / {totalRequired} unités couvertes
          </Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.needsBadge}>
            <Ionicons name="list" size={14} color={colors.primary} />
            <Text style={styles.needsText}>{campaign.needs.length} besoin{campaign.needs.length > 1 ? 's' : ''}</Text>
          </View>
          <View style={[styles.statusBadge, progress === 1 && styles.statusBadgeComplete]}>
            <Ionicons 
              name={progress === 1 ? "checkmark-circle" : "time"} 
              size={14} 
              color={progress === 1 ? colors.success : colors.textSecondary} 
            />
            <Text style={[styles.statusText, progress === 1 && styles.statusTextComplete]}>
              {progress === 1 ? 'Complété' : 'En cours'}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const createStyles = (colors: any, shadows: any) => StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.m,
    overflow: 'hidden',
    ...shadows.card,
  },
  imageContainer: {
    width: '100%',
    height: 180,
    position: 'relative',
    backgroundColor: colors.borderLight,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: SPACING.m,
  },
  header: {
    marginBottom: SPACING.s,
  },
  titleContainer: {
    marginBottom: SPACING.xs,
  },
  title: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: colors.text,
    lineHeight: 24,
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: SPACING.xs,
  },
  locationText: {
    fontSize: FONTS.sizes.xs,
    color: colors.textSecondary,
    marginLeft: 4,
  },
  description: {
    fontSize: FONTS.sizes.sm,
    color: colors.textSecondary,
    marginBottom: SPACING.m,
    lineHeight: 20,
  },
  progressSection: {
    marginBottom: SPACING.m,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  progressLabel: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.medium,
    color: colors.textSecondary,
  },
  progressPercentage: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    color: colors.primary,
  },
  progressStats: {
    marginTop: SPACING.xs,
    fontSize: FONTS.sizes.xs,
    color: colors.textTertiary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.s,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  needsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: SPACING.s,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  needsText: {
    fontSize: FONTS.sizes.xs,
    color: colors.primary,
    fontWeight: FONTS.weights.medium,
    marginLeft: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: SPACING.s,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  statusBadgeComplete: {
    backgroundColor: colors.successLight + '20',
  },
  statusText: {
    fontSize: FONTS.sizes.xs,
    color: colors.textSecondary,
    fontWeight: FONTS.weights.medium,
    marginLeft: 4,
  },
  statusTextComplete: {
    color: colors.success,
  },
});

export default React.memo(CampaignCard);


