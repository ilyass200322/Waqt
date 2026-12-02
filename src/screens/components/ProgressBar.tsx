import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { BORDER_RADIUS } from '../utils/theme';
import { useTheme } from '../utils/useTheme';

interface ProgressBarProps {
  progress: number; // value between 0 and 1
  height?: number;
  showLabel?: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, height = 10, showLabel = false }) => {
  const { colors } = useTheme();
  const clamped = useMemo(() => Math.max(0, Math.min(1, progress)), [progress]);
  const percentage = useMemo(() => Math.round(clamped * 100), [clamped]);

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.track,
          {
            height,
            borderRadius: height / 2,
            backgroundColor: colors.borderLight,
          },
        ]}
      >
        <View
          style={[
            styles.fill,
            {
              width: `${clamped * 100}%`,
              height: '100%',
              borderRadius: height / 2,
              backgroundColor: colors.primary,
            },
          ]}
        />
      </View>
      {showLabel && (
        <View style={styles.labelContainer}>
          <View style={[styles.label, { borderRadius: BORDER_RADIUS.sm, backgroundColor: colors.surfaceElevated }]}>
            {percentage > 0 && percentage < 100 ? (
              <View style={[styles.labelFill, { width: `${clamped * 100}%`, backgroundColor: colors.primary }]} />
            ) : null}
          </View>
        </View>
      )}
    </View>
  );
};

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    width: '100%',
  },
  track: {
    overflow: 'hidden',
    position: 'relative',
  },
  fill: {
    transition: 'width 0.3s ease',
  },
  labelContainer: {
    marginTop: 4,
    alignItems: 'flex-end',
  },
  label: {
    minWidth: 50,
    height: 18,
    paddingHorizontal: 6,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  labelFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    opacity: 0.1,
  },
});

export default React.memo(ProgressBar);


