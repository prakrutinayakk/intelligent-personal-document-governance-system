import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  TextStyle,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  RootStackParamList,
  ROUTES,
} from '../constants/routes';
import {
  COLORS,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';
import BrandLogo from '../components/common/BrandLogo';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useAuth } from '../context/AuthContext';

type SplashScreenProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.SPLASH
>;

export const SplashScreen: React.FC<SplashScreenProps> = ({
  navigation,
}) => {
  const { isAuthenticated } = useAuth();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(25)).current;

  useEffect(() => {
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

    const timer = setTimeout(() => {
      navigation.replace(
        isAuthenticated
          ? ROUTES.PERSONAL_LOCKER
          : ROUTES.LOGIN,
      );
    }, 2500);

    return () => clearTimeout(timer);
  }, [
    fadeAnim,
    slideAnim,
    navigation,
    isAuthenticated,
  ]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <BrandLogo
          size={96}
          animated={true}
          showGlow={true}
        />

        <Text style={styles.appName}>
          Document Vault
        </Text>

        <Text style={styles.tagline}>
          Intelligent Document Governance & Verification
        </Text>
      </Animated.View>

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
    backgroundColor: COLORS.background,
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