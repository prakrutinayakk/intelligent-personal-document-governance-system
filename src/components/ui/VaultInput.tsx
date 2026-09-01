import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';

import {
  BORDER_RADIUS,
  COLORS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/theme';

import {
  VaultIcon,
  IconName,
} from '../icons/VaultIcon';

interface VaultInputProps extends TextInputProps {
  label?: string;
  hint?: string;
  icon?: IconName;
  error?: string;
  containerStyle?: ViewStyle;
}

const VaultInput: React.FC<VaultInputProps> = ({
  label,
  hint,
  icon,
  error,
  containerStyle,
  style,
  ...props
}) => {
  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <Text style={styles.label}>
          {label}
        </Text>
      ) : null}

      <View
        style={[
          styles.inputWrap,
          error && styles.errorWrap,
        ]}
      >
        {icon ? (
          <VaultIcon
            name={icon}
            size={20}
            color={COLORS.textMuted}
          />
        ) : null}

        <TextInput
          {...props}
          placeholderTextColor={COLORS.textMuted}
          style={[
            styles.input,
            style,
          ]}
        />
      </View>

      {error ? (
        <Text style={styles.error}>
          {error}
        </Text>
      ) : hint ? (
        <Text style={styles.hint}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    gap: SPACING.xs,
  },

  label: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  inputWrap: {
    minHeight: 52,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  errorWrap: {
    borderColor: COLORS.error,
  },

  input: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.md,
    paddingVertical: SPACING.sm,
  },

  hint: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.xs,
  },

  error: {
    color: COLORS.error,
    fontSize: TYPOGRAPHY.fontSize.xs,
  },
});

export default VaultInput;