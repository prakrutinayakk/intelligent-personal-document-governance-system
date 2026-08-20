/**
 * Document Vault - Authentication Header Component (TypeScript)
 *
 * File Location: src/components/common/AuthHeader.tsx
 * Purpose: Reusable centered header layout component incorporating the BrandLogo badge,
 * high-contrast title text, and secondary descriptive subtitle text for authentication screens.
 */

import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import BrandLogo from './BrandLogo';

export interface AuthHeaderProps {
  /** Main screen heading title (e.g. 'Welcome Back', 'Create Account') */
  title: string;
  /** Secondary explanatory text below title */
  subtitle?: string;
  /** Size dimension of the BrandLogo badge. Default: 72 */
  logoSize?: number;
  /** Optional container style override */
  containerStyle?: ViewStyle;
}

export const AuthHeader: React.FC<AuthHeaderProps> = ({
  title,
  subtitle,
  logoSize = 72,
  containerStyle,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {/* Centered Brand Emblem */}
      <BrandLogo size={logoSize} animated={false} showGlow={true} style={styles.logo} />

      {/* Screen Title */}
      <Text style={styles.title}>{title}</Text>

      {/* Optional Subtitle */}
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: SPACING.lg,
    paddingHorizontal: SPACING.md,
    width: '100%',
  },
  logo: {
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.xxl, // 24px
    fontWeight: TYPOGRAPHY.fontWeight.bold as TextStyle['fontWeight'],
    color: COLORS.textPrimary,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.fontSize.sm, // 14px
    fontWeight: TYPOGRAPHY.fontWeight.regular as TextStyle['fontWeight'],
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xs,
    lineHeight: TYPOGRAPHY.fontSize.sm * TYPOGRAPHY.lineHeight.normal,
    maxWidth: 300,
  },
});

export default AuthHeader;