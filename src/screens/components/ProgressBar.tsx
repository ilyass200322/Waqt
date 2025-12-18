import React from 'react';
import { View } from 'react-native';
import { COLORS } from '../utils/theme';

interface ProgressBarProps {
  progress: number; // value between 0 and 1
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <View
      style={{
        height: 8,
        borderRadius: 999,
        backgroundColor: COLORS.border,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          height: '100%',
          width: `${clamped * 100}%`,
          backgroundColor: COLORS.primary,
        }}
      />
    </View>
  );
};

export default ProgressBar;


