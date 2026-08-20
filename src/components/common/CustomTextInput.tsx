/**
 * Document Vault - Custom Text Input Component (TypeScript)
 *
 * File Location: src/components/common/CustomTextInput.tsx
 * Purpose: Reusable form text input supporting labels, left/right icons, password
 * visibility toggling, focus border highlight, error state styling, and error messages.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  TextStyle,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../../constants/theme';

export interface CustomTextInputProps extends TextInputProps {
  /** Label text displayed above the input field */
  label?: string;
  /** Error message string. Triggers red border state when present */
  error?: string;
  /** Optional MaterialCommunityIcons icon name for left side */
  leftIcon?: string;
  /** Optional MaterialCommunityIcons icon name for right side */
  rightIcon?: string;
  /** Callback triggered when right icon is pressed */
  onRightIconPress?: () => void;
  /** Custom container style overrides */
  containerStyle?: ViewStyle;
}

export const CustomTextInput: React.FC<CustomTextInputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  secureTextEntry,
  editable = true,
  onFocus,
  onBlur,
  ...restProps
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(!secureTextEntry);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    if (onFocus) onFocus(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  // Determine active border color state
  let borderColor = COLORS.border;
  if (error) {
    borderColor = COLORS.error;
  } else if (isFocused) {
    borderColor = COLORS.primary;
  }

  const isPasswordInput = secureTextEntry !== undefined;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {/* Input Label */}
      {label ? <Text style={styles.label}>{label}</Text> : null}

      {/* Main Input Frame */}
      <View
        style={[
          styles.inputContainer,
          { borderColor },
          !editable && styles.disabledContainer,
        ]}
      >
        {/* Left Vector Icon */}
        {leftIcon ? (
          <MaterialCommunityIcons
            name={leftIcon}
            size={20}
            color={error ? COLORS.error : isFocused ? COLORS.primary : COLORS.textMuted}
            style={styles.leftIcon}
          />
        ) : null}

        {/* Text Input Field */}
        <TextInput
          style={[styles.input, !editable && styles.disabledInput]}
          placeholderTextColor={COLORS.textMuted}
          secureTextEntry={isPasswordInput ? !isPasswordVisible : false}
          editable={editable}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...restProps}
        />

        {/* Password Visibility Toggle or Custom Right Icon */}
        {isPasswordInput ? (
          <TouchableOpacity
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            style={styles.rightIconButton}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={COLORS.textMuted}
            />
          </TouchableOpacity>
        ) : rightIcon ? (
          <TouchableOpacity
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
            style={styles.rightIconButton}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name={rightIcon}
              size={20}
              color={COLORS.textMuted}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Validation Error Message */}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: SPACING.md,
    width: '100%',
  },
  label: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.medium as TextStyle['fontWeight'],
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderRadius: BORDER_RADIUS.md, // 12px
    paddingHorizontal: SPACING.md,
    height: 52,
  },
  disabledContainer: {
    backgroundColor: COLORS.divider,
    borderColor: COLORS.border,
  },
  leftIcon: {
    marginRight: SPACING.sm,
  },
  rightIconButton: {
    padding: SPACING.xs,
    marginLeft: SPACING.xs,
  },
  input: {
    flex: 1,
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textPrimary,
    paddingVertical: 0,
  },
  disabledInput: {
    color: COLORS.textMuted,
  },
  errorText: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.error,
    marginTop: SPACING.xs,
    marginLeft: SPACING.xs,
  },
});

export default CustomTextInput;