import React, { useMemo } from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { CampaignNeed } from '../types/models';
import { COLORS, SPACING, BORDER_RADIUS, FONTS, SHADOWS } from '../utils/theme';
import { calculateProgress } from '../utils/helpers';
import ProgressBar from './ProgressBar';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  need: CampaignNeed;
  onEngage?: () => void;
  disabled?: boolean;
}

const NeedItem: React.FC<Props> = ({ need, onEngage, disabled }) => {
  const progress = useMemo(
    () => calculateProgress(need.quantityFulfilled, need.quantityRequired),
    [need.quantityFulfilled, need.quantityRequired]
  );

  const remaining = useMemo(
    () => need.quantityRequired - need.quantityFulfilled,
    [need.quantityRequired, need.quantityFulfilled]
  );

  const isComplete = remaining <= 0;
  const progressPercentage = useMemo(() => Math.round(progress * 100), [progress]);

  const getTypeIcon = () => {
    switch (need.type) {
      case 'material':
        return 'cube-outline';
      case 'volunteer':
        return 'people-outline';
      case 'financial':
        return 'cash-outline';
      default:
        return 'help-outline';
    }
  };

  const getTypeLabel = () => {
    switch (need.type) {
      case 'material':
        return 'Matériel';
      case 'volunteer':
        return 'Bénévolat';
      case 'financial':
        return 'Financier';
      default:
        return 'Autre';
    }
  };

  return (
    <View style={[styles.container, isComplete && styles.containerComplete]}>
      <View style={styles.header}>
        <View style={styles.titleSection}>
          <View style={styles.titleRow}>
            <Ionicons 
              name={getTypeIcon()} 
              size={18} 
              color={isComplete ? COLORS.success : COLORS.primary} 
            />
            <Text style={styles.title} numberOfLines={1}>
              {need.title}
            </Text>
          </View>
          <View style={styles.typeBadge}>
            <Text style={styles.typeText}>{getTypeLabel()}</Text>
          </View>
        </View>
        {onEngage && (
          <Pressable
            disabled={disabled || isComplete}
            onPress={onEngage}
            style={({ pressed }) => [
              styles.actionButton,
              isComplete && styles.actionButtonDisabled,
              pressed && !isComplete && !disabled && styles.actionButtonPressed,
            ]}
          >
            <Ionicons
              name={isComplete ? 'checkmark-circle' : 'add-circle'}
              size={16}
              color={isComplete || disabled ? COLORS.textTertiary : 'white'}
            />
            <Text
              style={[
                styles.actionButtonText,
                (isComplete || disabled) && styles.actionButtonTextDisabled,
              ]}
            >
              {isComplete ? 'Complet' : 'Participer'}
            </Text>
          </Pressable>
        )}
      </View>

      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>Progression</Text>
          <Text style={styles.progressPercentage}>{progressPercentage}%</Text>
        </View>
        <ProgressBar progress={progress} height={8} />
        <View style={styles.statsRow}>
          <Text style={styles.statsText}>
            {need.quantityFulfilled} / {need.quantityRequired} {need.unit ?? 'unités'}
          </Text>
          {remaining > 0 && (
            <Text style={styles.remainingText}>
              {remaining} restant{remaining > 1 ? 's' : ''}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: SPACING.m,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    marginBottom: SPACING.s,
    backgroundColor: COLORS.surface,
    ...SHADOWS.small,
  },
  containerComplete: {
    borderColor: COLORS.success + '40',
    backgroundColor: COLORS.successLight + '08',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.m,
  },
  titleSection: {
    flex: 1,
    paddingRight: SPACING.s,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  title: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginLeft: SPACING.xs,
    flex: 1,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.s,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.xs,
    marginTop: SPACING.xs,
  },
  typeText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    fontWeight: FONTS.weights.medium,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.s,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.primary,
    ...SHADOWS.small,
  },
  actionButtonPressed: {
    backgroundColor: COLORS.primaryDark,
    transform: [{ scale: 0.95 }],
  },
  actionButtonDisabled: {
    backgroundColor: COLORS.borderLight,
  },
  actionButtonText: {
    color: 'white',
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    marginLeft: 4,
  },
  actionButtonTextDisabled: {
    color: COLORS.textTertiary,
  },
  progressSection: {
    marginTop: SPACING.xs,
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
    color: COLORS.textSecondary,
  },
  progressPercentage: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    color: COLORS.primary,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  statsText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    fontWeight: FONTS.weights.medium,
  },
  remainingText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textTertiary,
    fontStyle: 'italic',
  },
});

export default React.memo(NeedItem);


