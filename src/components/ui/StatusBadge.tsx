import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  BORDER_RADIUS,
  COLORS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/theme';
import {
  DocumentStatus,
  PermissionLevel,
} from '../../types/documents';
import {
  VaultIcon,
  IconName,
} from '../icons/VaultIcon';

interface StatusBadgeProps {
  status:
    | DocumentStatus
    | PermissionLevel
    | 'expiring'
    | 'shared';
  compact?: boolean;
}

interface StatusConfig {
  label: string;
  color: string;
  background: string;
  icon: IconName;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  compact = false,
}) => {
  const config: Record<StatusBadgeProps['status'], StatusConfig> = {
    verified: {
      label: 'Verified',
      color: COLORS.success,
      background: COLORS.successBg,
      icon: 'check',
    },

    pending: {
      label: 'Pending review',
      color: COLORS.warning,
      background: COLORS.warningBg,
      icon: 'clock',
    },

    expired: {
      label: 'Expired',
      color: COLORS.error,
      background: COLORS.errorBg,
      icon: 'error',
    },

    expiring: {
      label: 'Expiring soon',
      color: COLORS.warning,
      background: COLORS.warningBg,
      icon: 'warning',
    },

    shared: {
      label: 'Shared with you',
      color: COLORS.info,
      background: COLORS.infoBg,
      icon: 'people',
    },

    owner: {
      label: 'Owner',
      color: COLORS.accent,
      background: COLORS.infoBg,
      icon: 'lock',
    },

    editor: {
      label: 'Can edit',
      color: COLORS.info,
      background: COLORS.infoBg,
      icon: 'edit',
    },

    viewer: {
      label: 'View only',
      color: COLORS.primary,
      background: COLORS.surface,
      icon: 'eye',
    },
  };

  const item = config[status];

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: item.background },
        compact && styles.compact,
      ]}
    >
      <VaultIcon
        name={item.icon}
        size={compact ? 12 : 14}
        color={item.color}
      />

      <Text
        style={[
          styles.text,
          { color: item.color },
          compact && styles.compactText,
        ]}
      >
        {item.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: BORDER_RADIUS.round,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },

  compact: {
    paddingHorizontal: 6,
    paddingVertical: 3,
  },

  text: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  compactText: {
    fontSize: 10,
  },
});

export default StatusBadge;