import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  BORDER_RADIUS,
  COLORS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/theme';

import PrimaryButton from './PrimaryButton';
import VaultIcon from '../icons/VaultIcon';

type StateViewMode =
  | 'loading'
  | 'empty'
  | 'error'
  | 'success';

interface StateViewProps {
  mode: StateViewMode;
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface StateDefaults {
  title: string;
  message: string;
  icon: 'lock' | 'file' | 'error' | 'check';
}

const StateView: React.FC<StateViewProps> = ({
  mode,
  title,
  message,
  actionLabel,
  onAction,
}) => {
  const defaults: Record<StateViewMode, StateDefaults> = {
    loading: {
      title: 'Unlocking your vault',
      message:
        'Your documents are being secured for viewing.',
      icon: 'lock',
    },

    empty: {
      title: 'Your vault is clear',
      message:
        'Add your first document to start building your secure collection.',
      icon: 'file',
    },

    error: {
      title: 'Vault connection interrupted',
      message:
        'We could not load this area. Please try again.',
      icon: 'error',
    },

    success: {
      title: 'All set',
      message:
        'Your changes have been secured.',
      icon: 'check',
    },
  };

  const item = defaults[mode];

  const iconColor =
    mode === 'error'
      ? COLORS.error
      : mode === 'success'
        ? COLORS.success
        : COLORS.accent;

  return (
    <View style={styles.container}>
      {mode === 'loading' ? (
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
        />
      ) : (
        <View
          style={[
            styles.iconContainer,
            mode === 'error' && styles.errorIcon,
            mode === 'success' && styles.successIcon,
          ]}
        >
          <VaultIcon
            name={item.icon}
            size={30}
            color={iconColor}
          />
        </View>
      )}

      <Text style={styles.title}>
        {title || item.title}
      </Text>

      <Text style={styles.message}>
        {message || item.message}
      </Text>

      {actionLabel && onAction ? (
        <PrimaryButton
          label={actionLabel}
          onPress={onAction}
          variant="outline"
          style={styles.action}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xxxl,
    minHeight: 260,
  },

  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: BORDER_RADIUS.round,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.infoBg,
    marginBottom: SPACING.lg,
  },

  errorIcon: {
    backgroundColor: COLORS.errorBg,
  },

  successIcon: {
    backgroundColor: COLORS.successBg,
  },

  title: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    textAlign: 'center',
  },

  message: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.md,
    lineHeight:
      TYPOGRAPHY.fontSize.md *
      TYPOGRAPHY.lineHeight.normal,
    textAlign: 'center',
    marginTop: SPACING.sm,
    maxWidth: 280,
  },

  action: {
    marginTop: SPACING.lg,
  },
});

export default StateView;