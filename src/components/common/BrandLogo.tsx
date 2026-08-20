/**
 * Document Vault - Brand Logo Component (TypeScript)
 *
 * File Location: src/components/common/BrandLogo.tsx
 * Purpose: Reusable, vector-styled brand logo emblem for Document Vault.
 * Supports configurable dimensions, optional glowing backdrop, text title/tagline display,
 * and entry pulse scale animations using React Native's native Animated API.
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing, ViewStyle, TextStyle } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SPACING, TYPOGRAPHY, SHADOWS } from '../../constants/theme';

export interface BrandLogoProps {
  /** Size in density-independent pixels (dp) for the circular icon badge. Default: 80 */
  size?: number;
  /** Whether to render the 'Document Vault' title and tagline under the logo emblem. Default: false */
  showTitle?: boolean;
  /** Custom subtitle/tagline text when showTitle is true */
  tagline?: string;
  /** Enable subtle continuous pulse scale animation. Default: false */
  animated?: boolean;
  /** Enable background blue glow ring effect. Default: true */
  showGlow?: boolean;
  /** Custom badge background color. Default: COLORS.primary */
  badgeColor?: string;
  /** Custom icon tint color. Default: COLORS.background */
  iconColor?: string;
  /** Optional container style override */
  style?: ViewStyle;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 80,
  showTitle = false,
  tagline = 'Intelligent Document Governance & Verification',
  animated = false,
  showGlow = true,
  badgeColor = COLORS.primary,
  iconColor = COLORS.background,
  style,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (animated) {
      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.08,
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1.0,
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );
      animation.start();
      return () => animation.stop();
    } else {
      pulseAnim.setValue(1);
    }
  }, [animated, pulseAnim]);

  const containerRadius = size / 2;
  const iconSize = size * 0.52;
  const glowSize = size * 1.35;

  return (
    <View style={[styles.container, style]}>
      {/* Animated Scale Wrapper */}
      <Animated.View style={[styles.animationContainer, { transform: [{ scale: pulseAnim }] }]}>
        {/* Background Security Glow Ring */}
        {showGlow && (
          <View
            style={[
              styles.glowRing,
              {
                width: glowSize,
                height: glowSize,
                borderRadius: glowSize / 2,
              },
            ]}
          />
        )}

        {/* Circular Shield Badge Container */}
        <View
          style={[
            styles.badge,
            {
              width: size,
              height: size,
              borderRadius: containerRadius,
              backgroundColor: badgeColor,
            },
            SHADOWS.button,
          ]}
        >
          <MaterialCommunityIcons
            name="shield-lock"
            size={iconSize}
            color={iconColor}
          />
        </View>
      </Animated.View>

      {/* Optional Brand Title & Tagline */}
      {showTitle && (
        <View style={styles.textContainer}>
          <Text style={styles.titleText}>Document Vault</Text>
          {tagline ? <Text style={styles.taglineText}>{tagline}</Text> : null}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  animationContainer: {
    alignItems: 'center',
  },
  glowRing: {
    position: 'absolute',
    backgroundColor: COLORS.glow,
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.3)',
  },
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  textContainer: {
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  titleText: {
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: TYPOGRAPHY.fontWeight.bold as TextStyle['fontWeight'],
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  taglineText: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: TYPOGRAPHY.fontWeight.medium as TextStyle['fontWeight'],
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
    textAlign: 'center',
    maxWidth: 260,
  },
});

export default React.memo(BrandLogo);
