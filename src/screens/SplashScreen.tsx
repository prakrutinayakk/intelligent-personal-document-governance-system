/**
 * Document Vault - Splash Screen Component (TypeScript)
 *
 * File Location: src/screens/SplashScreen.tsx
 * Purpose: Initial landing screen displayed upon app startup. Performs smooth
 * fade-in & slide-up animations using React Native's Native Driver Animated API,
 * presents branded visual elements (BrandLogo, LoadingSpinner), and automatically
 * navigates to the Login screen after 3 seconds.
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing, TextStyle } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, ROUTES } from '../constants/routes';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';
import BrandLogo from '../components/common/BrandLogo';
import LoadingSpinner from '../components/common/LoadingSpinner';

type SplashScreenProps = NativeStackScreenProps<RootStackParamList, typeof ROUTES.SPLASH>;

export const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  // Animation Controller Values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(25)).current;

  useEffect(() => {
    // 1. Parallel Entrance Animation: Fade in opacity & slide up Y offset
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 900,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    // 2. Scheduled Navigation Transition: Replace Splash with Login after 3000ms
    const timer = setTimeout(() => {
      navigation.replace(ROUTES.LOGIN);
    }, 3000);

    // Clean up timer on unmount to avoid memory leaks
    return () => clearTimeout(timer);
  }, [fadeAnim, slideAnim, navigation]);

  return (
    <View style={styles.container}>
      {/* Centered Animated Content */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {/* Brand Logo with Continuous Security Pulse */}
        <BrandLogo size={96} animated={true} showGlow={true} />

        {/* Application Name */}
        <Text style={styles.appName}>Document Vault</Text>

        {/* Tagline */}
        <Text style={styles.tagline}>
          Intelligent Document Governance & Verification
        </Text>
      </Animated.View>

      {/* Bottom Loading Activity Indicator */}
      <View style={styles.footer}>
        <LoadingSpinner
          size="small"
          color={COLORS.primary}
          text="Preparing your secure document vault..."
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background, // Pure White (#FFFFFF)
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    fontSize: TYPOGRAPHY.fontSize.display,
    fontWeight: TYPOGRAPHY.fontWeight.bold as TextStyle['fontWeight'],
    color: COLORS.textPrimary,
    marginTop: SPACING.lg,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  tagline: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.medium as TextStyle['fontWeight'],
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
    textAlign: 'center',
    maxWidth: 280,
  },
  footer: {
    position: 'absolute',
    bottom: SPACING.xxl,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
});

export default SplashScreen;