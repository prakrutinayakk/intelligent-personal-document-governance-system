import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { COLORS } from '../../constants/theme';
import { VaultIcon, IconName } from '../icons/VaultIcon';

interface IconButtonProps {
  icon: IconName;
  onPress: () => void;
  color?: string;
  size?: number;
  badge?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
}

export const IconButton = ({
  icon,
  onPress,
  color = COLORS.textPrimary,
  size = 24,
  badge = false,
  style,
  accessibilityLabel,
}: IconButtonProps): React.ReactElement => (
  <Pressable
    accessibilityLabel={accessibilityLabel || icon}
    hitSlop={8}
    onPress={onPress}
    style={({ pressed }) => [styles.base, pressed && styles.pressed, style]}
  >
    <VaultIcon name={icon} size={size} color={color} />
    {badge ? <View style={styles.badge} /> : null}
  </Pressable>
);

const styles = StyleSheet.create({
  base: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
  },
  pressed: { opacity: 0.6 },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.error,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
});
