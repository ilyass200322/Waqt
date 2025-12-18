import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { CampaignNeed } from '../types/models';
import { COLORS, SPACING } from '../utils/theme';
import { calculateProgress } from '../utils/helpers';
import ProgressBar from './ProgressBar';

interface Props {
  need: CampaignNeed;
  onEngage?: () => void;
  disabled?: boolean;
}

const NeedItem: React.FC<Props> = ({ need, onEngage, disabled }) => {
  const progress = calculateProgress(need.quantityFulfilled, need.quantityRequired);

  const remaining = need.quantityRequired - need.quantityFulfilled;

  return (
    <View
      style={{
        padding: SPACING.m,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginBottom: SPACING.s,
        backgroundColor: COLORS.surface,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: SPACING.s,
        }}
      >
        <View style={{ flex: 1, paddingRight: SPACING.s }}>
          <Text
            style={{
              fontWeight: '600',
              color: COLORS.text,
              marginBottom: 2,
            }}
          >
            {need.title}
          </Text>
          <Text style={{ fontSize: 12, color: COLORS.textSecondary }}>
            {need.type === 'material' ? 'Besoin matériel' : 'Bénévolat'}
          </Text>
        </View>
        {onEngage && (
          <Pressable
            disabled={disabled || remaining <= 0}
            onPress={onEngage}
            style={({ pressed }) => ({
              paddingHorizontal: SPACING.m,
              paddingVertical: 6,
              borderRadius: 999,
              backgroundColor:
                disabled || remaining <= 0
                  ? COLORS.border
                  : pressed
                  ? COLORS.primary
                  : COLORS.primary,
              alignSelf: 'center',
              opacity: pressed ? 0.8 : 1,
            })}
          >
            <Text
              style={{
                color: disabled || remaining <= 0 ? COLORS.textSecondary : 'white',
                fontSize: 13,
                fontWeight: '500',
              }}
            >
              {remaining <= 0 ? 'Complet' : 'Participer'}
            </Text>
          </Pressable>
        )}
      </View>

      <ProgressBar progress={progress} />
      <Text
        style={{
          marginTop: SPACING.xs,
          fontSize: 12,
          color: COLORS.textSecondary,
        }}
      >
        {need.quantityFulfilled} / {need.quantityRequired} {need.unit ?? 'unités'}
      </Text>
    </View>
  );
};

export default NeedItem;


