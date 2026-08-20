/**
 * Document Vault - Design System & Theme Tokens (TypeScript)
 *
 * File Location: src/constants/theme.ts
 * Purpose: Provides type-safe design tokens for colors, typography, spacing,
 * border radii, and elevation shadows across the entire React Native application.
 */

export interface ColorTheme {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  secondary: string;
  secondaryLight: string;
  accent: string;
  background: string;
  surface: string;
  card: string;
  border: string;
  divider: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  success: string;
  successBg: string;
  warning: string;
  warningBg: string;
  error: string;
  errorBg: string;
  info: string;
  infoBg: string;
  overlay: string;
  glow: string;
}

export interface SpacingTheme {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  xxxl: number;
}

export interface TypographyTheme {
  fontSize: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    display: number;
    hero: number;
  };
  fontWeight: {
    regular: '400';
    medium: '500';
    semibold: '600';
    bold: '700';
    black: '900';
  };
  lineHeight: {
    tight: number;
    normal: number;
    relaxed: number;
  };
}

export interface BorderRadiusTheme {
  xs: number;
  sm: number;
  md: number;
  lg: number; // 16px default card radius
  xl: number;
  round: number;
}

export interface ShadowStyle {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export interface ShadowsTheme {
  none: ShadowStyle;
  subtle: ShadowStyle;
  medium: ShadowStyle;
  button: ShadowStyle;
  heavy: ShadowStyle;
}

export interface Theme {
  colors: ColorTheme;
  spacing: SpacingTheme;
  typography: TypographyTheme;
  borderRadius: BorderRadiusTheme;
  shadows: ShadowsTheme;
}

export const COLORS: ColorTheme = {
  // Brand Colors
  primary: '#2563EB',         // Royal Blue
  primaryDark: '#1D4ED8',     // Deep Royal Blue
  primaryLight: '#3B82F6',    // Light Royal Blue
  secondary: '#60A5FA',       // Sky Accent Blue
  secondaryLight: '#93C5FD',  // Soft Accent Blue
  accent: '#1E40AF',          // Midnight Blue Accent

  // Surface & Neutral Colors
  background: '#FFFFFF',      // Pure White Background
  surface: '#F8FAFC',         // Light Gray Surface Background
  card: '#FFFFFF',            // Card Background
  border: '#E2E8F0',          // Subtle Border Gray
  divider: '#F1F5F9',         // Divider Line Color

  // Typography Colors
  textPrimary: '#0F172A',     // Slate 900 - High Contrast Body & Titles
  textSecondary: '#475569',   // Slate 600 - Secondary Body Text
  textMuted: '#94A3B8',       // Slate 400 - Subtitles & Placeholders
  textInverse: '#FFFFFF',     // White Text on Dark/Primary Backgrounds

  // Status & Feedback Colors
  success: '#10B981',         // Emerald Green (Verified Status)
  successBg: '#D1FAE5',       // Emerald Soft Background
  warning: '#F59E0B',         // Amber Yellow (Expiring Soon Status)
  warningBg: '#FEF3C7',       // Amber Soft Background
  error: '#EF4444',           // Coral Red (Tampered / Error Status)
  errorBg: '#FEE2E2',         // Coral Soft Background
  info: '#0EA5E9',            // Sky Blue (Informational Status)
  infoBg: '#E0F2FE',          // Sky Blue Soft Background

  // Special Visual Tokens
  overlay: 'rgba(15, 23, 42, 0.4)',
  glow: 'rgba(37, 99, 235, 0.25)',
};

export const SPACING: SpacingTheme = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const TYPOGRAPHY: TypographyTheme = {
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    display: 32,
    hero: 40,
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    black: '900',
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const BORDER_RADIUS: BorderRadiusTheme = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,      // 16px Rounded Cards
  xl: 24,
  round: 9999, // Pill & Circular Elements
};

export const SHADOWS: ShadowsTheme = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  subtle: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  button: {
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  heavy: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 10,
  },
};

export const theme: Theme = {
  colors: COLORS,
  spacing: SPACING,
  typography: TYPOGRAPHY,
  borderRadius: BORDER_RADIUS,
  shadows: SHADOWS,
};

export default theme;