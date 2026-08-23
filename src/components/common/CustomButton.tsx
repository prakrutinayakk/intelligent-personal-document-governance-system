/**
 * Document Vault - Custom Button Component (TypeScript)
 *
 * File Location: src/components/common/CustomButton.tsx
 * Purpose: Reusable primary and outlined button supporting loading indicators,
 * disabled states, touch feedback, rounded corners, and shadow elevation.
 */

import React from 'react';
import {
  Pressable,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Platform,
} from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

export interface CustomButtonProps {
  /** Text displayed inside the button */
  title: string;
  /** Callback triggered on press */
  onPress: () => void;
  /** Displays a loading spinner and disables clicks when true */
  loading?: boolean;
  /** Disables click interaction and applies muted gray style when true */
  disabled?: boolean;
  /** Renders transparent background with primary border when true */
  outlined?: boolean;
  /** Custom container style overrides */
  style?: ViewStyle;
  /** Custom text style overrides */
  textStyle?: TextStyle;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  outlined = false,
  style,
  textStyle,
}) => {
  const isInteractive = !disabled && !loading;

  // Determine dynamic container style
  const containerStyle: ViewStyle[] = [styles.baseButton];

  if (outlined) {
    containerStyle.push(styles.outlinedButton);
  } else {
    containerStyle.push(styles.primaryButton);
    if (isInteractive) {
      containerStyle.push(SHADOWS.button as any);
    }
  }

  if (disabled) {
    containerStyle.push(outlined ? styles.disabledOutlined : styles.disabledPrimary);
  }

  // Determine dynamic text style
  const titleStyle: TextStyle[] = [styles.baseText];

  if (outlined) {
    titleStyle.push(disabled ? styles.disabledOutlinedText : styles.outlinedText);
  } else {
    titleStyle.push(disabled ? styles.disabledPrimaryText : styles.primaryText);
  }

  return (
    <Pressable
      onPress={isInteractive ? onPress : undefined}
      style={({ pressed }) => [
        containerStyle,
        pressed && isInteractive && styles.pressed,
        style,
      ]}
      android_ripple={{
        color: outlined ? 'rgba(37, 99, 235, 0.12)' : 'rgba(255, 255, 255, 0.25)',
      }}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={outlined ? COLORS.primary : COLORS.background}
        />
      ) : (
        <Text style={[titleStyle, textStyle]}>{title}</Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    height: 52,
    borderRadius: BORDER_RADIUS.md, // 12px
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
    width: '100%',
    marginVertical: SPACING.xs,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  outlinedButton: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  disabledPrimary: {
    backgroundColor: COLORS.border,
  },
  disabledOutlined: {
    borderColor: COLORS.textMuted,
    backgroundColor: 'transparent',
  },
  pressed: {
    opacity: Platform.OS === 'ios' ? 0.82 : 1,
    transform: [{ scale: 0.985 }],
  },
  baseText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.semibold as TextStyle['fontWeight'],
    textAlign: 'center',
  },
  primaryText: {
    color: COLORS.background,
  },
  outlinedText: {
    color: COLORS.primary,
  },
  disabledPrimaryText: {
    color: COLORS.textMuted,
  },
  disabledOutlinedText: {
    color: COLORS.textMuted,
  },
});

export default CustomButton;