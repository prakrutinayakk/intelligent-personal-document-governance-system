import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { VaultIcon, IconName } from '../icons/VaultIcon';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  icon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  icon,
  loading = false,
  disabled = false,
  style,
}) => {
  const isDisabled = disabled || loading;

  const isFilled =
    variant === 'primary' ||
    variant === 'secondary' ||
    variant === 'danger';

  const iconColor = isFilled
    ? COLORS.textInverse
    : variant === 'ghost'
      ? COLORS.primary
      : COLORS.primary;

  return (
    <Pressable
      disabled={isDisabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={isFilled ? COLORS.textInverse : COLORS.primary}
        />
      ) : (
        <>
          {icon ? (
            <VaultIcon
              name={icon}
              color={iconColor}
              size={18}
            />
          ) : null}

          <Text
            style={[
              styles.label,
              isFilled ? styles.lightLabel : styles.darkLabel,
            ]}
          >
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },

  primary: {
    backgroundColor: COLORS.primary,
    ...SHADOWS.button,
  },

  secondary: {
    backgroundColor: COLORS.secondary,
  },

  outline: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },

  danger: {
    backgroundColor: COLORS.error,
  },

  ghost: {
    backgroundColor: 'transparent',
    paddingHorizontal: SPACING.sm,
  },

  label: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  lightLabel: {
    color: COLORS.textInverse,
  },

  darkLabel: {
    color: COLORS.primary,
  },

  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },

  disabled: {
    opacity: 0.45,
  },
});

export default PrimaryButton;