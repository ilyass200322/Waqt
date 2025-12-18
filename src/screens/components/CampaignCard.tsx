import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { Campaign } from '../types/models';
import { COLORS, SHADOWS, SPACING } from '../utils/theme';
import { calculateProgress } from '../utils/helpers';
import ProgressBar from './ProgressBar';

interface Props {
  campaign: Campaign;
  onPress: () => void;
}

const CampaignCard: React.FC<Props> = ({ campaign, onPress }) => {
  const totalRequired = campaign.needs.reduce((sum, n) => sum + n.quantityRequired, 0);
  const totalFulfilled = campaign.needs.reduce((sum, n) => sum + n.quantityFulfilled, 0);
  const progress = calculateProgress(totalFulfilled, totalRequired);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: COLORS.surface,
        borderRadius: 16,
        marginBottom: SPACING.m,
        overflow: 'hidden',
        opacity: pressed ? 0.9 : 1,
        ...SHADOWS.small,
      })}
    >
      {campaign.imageUrl && (
        <Image
          source={{ uri: campaign.imageUrl }}
          style={{ width: '100%', height: 160 }}
        />
      )}
      <View style={{ padding: SPACING.m }}>
        <Text
          style={{
            fontSize: 18,
            fontWeight: '600',
            color: COLORS.text,
            marginBottom: SPACING.s,
          }}
        >
          {campaign.title}
        </Text>
        <Text
          numberOfLines={2}
          style={{ color: COLORS.textSecondary, marginBottom: SPACING.m }}
        >
          {campaign.description}
        </Text>
        <ProgressBar progress={progress} />
        <Text
          style={{
            marginTop: SPACING.s,
            fontSize: 12,
            color: COLORS.textSecondary,
          }}
        >
          {totalFulfilled} / {totalRequired} unités couvertes
        </Text>
      </View>
    </Pressable>
  );
};

export default CampaignCard;


