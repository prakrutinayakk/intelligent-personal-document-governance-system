/**
 * Document Vault - Loading Spinner Component (TypeScript)
 *
 * File Location: src/components/common/LoadingSpinner.tsx
 * Purpose: Reusable loading activity indicator styled with system theme tokens.
 * Supports configurable activity spinner size, custom theme colors, progress text labels,
 * and an optional fullScreen modal overlay mode.
 */

import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';

export interface LoadingSpinnerProps {
  /** Size of ActivityIndicator ('small' | 'large' or number). Default: 'large' */
  size?: 'small' | 'large' | number;
  /** Custom spinner color tint. Default: COLORS.primary (#2563EB) */
  color?: string;
  /** Optional loading message displayed under the spinner */
  text?: string;
  /** Render as a full-screen semi-transparent backdrop overlay. Default: false */
  fullScreen?: boolean;
  /** Container style overrides */
  style?: ViewStyle;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'large',
  color = COLORS.primary,
  text,
  fullScreen = false,
  style,
}) => {
  const content = (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={color} />
      {text ? <Text style={styles.text}>{text}</Text> : null}
    </View>
  );

  if (fullScreen) {
    return <View style={styles.fullScreenOverlay}>{content}</View>;
  }

  return content;
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.md,
  },
  fullScreenOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: COLORS.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  text: {
    marginTop: SPACING.sm,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.medium as TextStyle['fontWeight'],
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});

export default LoadingSpinner;
