import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  BORDER_RADIUS,
  COLORS,
  SPACING,
  TYPOGRAPHY,
  SHADOWS,
} from '../../constants/theme';

import { VaultDocument } from '../../types/documents';

import {
  formatDocumentType,
  formatRelativeDate,
  getExpiryLabel,
} from '../../utils/formatters';

import StatusBadge from '../ui/StatusBadge';
import VaultIcon from '../icons/VaultIcon';

interface DocumentCardProps {
  document: VaultDocument;
  selected?: boolean;
  onPress: () => void;
  onLongPress?: () => void;
}

const DocumentCard: React.FC<DocumentCardProps> = ({
  document,
  selected = false,
  onPress,
  onLongPress,
}) => {
  const isExpired = document.status === 'expired';

  const isExpiring =
    !isExpired &&
    !!document.expiresAt &&
    Math.ceil(
      (new Date(document.expiresAt).getTime() - Date.now()) /
        86400000,
    ) <= 30;

  const iconName =
    document.type === 'pdf'
      ? 'pdf'
      : document.type === 'image'
        ? 'image'
        : 'file';

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.card,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
    >
      <View
        style={[
          styles.fileIcon,
          { backgroundColor: document.color },
        ]}
      >
        <VaultIcon
          name={iconName}
          size={24}
          color={COLORS.primaryDark}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text
            numberOfLines={1}
            style={styles.name}
          >
            {document.name}
          </Text>

          <VaultIcon
            name="more"
            size={22}
            color={COLORS.textMuted}
          />
        </View>

        <Text style={styles.meta}>
          {formatDocumentType(document.type)}
          {' • '}
          {document.size}
          {' • '}
          {formatRelativeDate(document.updatedAt)}
        </Text>

        <View style={styles.badgeRow}>
          <StatusBadge
            compact
            status={document.status}
          />

          {document.owner !== 'me' ? (
            <StatusBadge
              compact
              status="shared"
            />
          ) : null}

          {isExpiring ? (
            <StatusBadge
              compact
              status="expiring"
            />
          ) : null}
        </View>

        <Text
          style={[
            styles.expiry,
            isExpired && styles.expired,
          ]}
        >
          {getExpiryLabel(document.expiresAt)}
        </Text>
      </View>

      {selected ? (
        <View style={styles.selection}>
          <VaultIcon
            name="check"
            size={14}
            color={COLORS.textInverse}
          />
        </View>
      ) : null}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    position: 'relative',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    flexDirection: 'row',
    gap: SPACING.md,
    ...SHADOWS.subtle,
  },

  selected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.infoBg,
  },

  pressed: {
    opacity: 0.78,
  },

  fileIcon: {
    width: 48,
    height: 56,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    flex: 1,
    minWidth: 0,
    gap: 5,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },

  name: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  meta: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.xs,
  },

  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },

  expiry: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.xs,
  },

  expired: {
    color: COLORS.error,
  },

  selection: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.round,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default DocumentCard;