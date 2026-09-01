import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  COLORS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/theme';

import VaultIcon from '../icons/VaultIcon';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: React.ReactNode;
  dark?: boolean;
}

const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  onBack,
  right,
  dark = false,
}) => {
  return (
    <View
      style={[
        styles.header,
        dark && styles.darkHeader,
      ]}
    >
      <View style={styles.left}>
        {onBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={12}
            onPress={onBack}
            style={styles.back}
          >
            <VaultIcon
              name="back"
              size={30}
              color={
                dark
                  ? COLORS.textInverse
                  : COLORS.textPrimary
              }
            />
          </Pressable>
        ) : null}

        <View style={styles.titleContainer}>
          <Text
            style={[
              styles.title,
              dark && styles.darkText,
            ]}
          >
            {title}
          </Text>

          {subtitle ? (
            <Text
              style={[
                styles.subtitle,
                dark && styles.darkMuted,
              ]}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      {right ? (
        <View style={styles.right}>
          {right}
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  darkHeader: {
    backgroundColor: COLORS.primaryDark,
  },

  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  back: {
    marginLeft: -SPACING.sm,
    padding: SPACING.xs,
  },

  titleContainer: {
    flexShrink: 1,
  },

  title: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    letterSpacing: -0.4,
  },

  subtitle: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    marginTop: SPACING.xs,
  },

  darkText: {
    color: COLORS.textInverse,
  },

  darkMuted: {
    color: COLORS.secondaryLight,
  },

  right: {
    marginLeft: SPACING.sm,
  },
});

export default ScreenHeader;