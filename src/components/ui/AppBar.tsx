import React from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import {
  COLORS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/theme';

import VaultIcon from '../icons/VaultIcon';

interface AppBarProps {
  title: string;
  onMenuPress: () => void;
  onNotificationPress: () => void;
  notificationBadge?: boolean;
  style?: ViewStyle;
}

const AppBar: React.FC<AppBarProps> = ({
  title,
  onMenuPress,
  onNotificationPress,
  notificationBadge = true,
  style,
}) => {
  const handleMenuPress = () => {
    console.log('HAMBURGER PRESSED');
    onMenuPress();
  };

  return (
    <View style={[styles.wrapper, style]}>
      <View style={styles.container}>
        <Pressable
          onPress={handleMenuPress}
          hitSlop={12}
          android_ripple={{ color: COLORS.divider }}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.pressed,
          ]}
        >
          <VaultIcon
            name="menu"
            size={26}
            color={COLORS.textPrimary}
          />
        </Pressable>

        <Text
          style={styles.title}
          numberOfLines={1}
        >
          {title}
        </Text>

        <Pressable
          onPress={onNotificationPress}
          hitSlop={12}
          android_ripple={{ color: COLORS.divider }}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.pressed,
          ]}
        >
          <VaultIcon
            name="notification"
            size={25}
            color={COLORS.textPrimary}
          />

          {notificationBadge ? (
            <View style={styles.badge} />
          ) : null}
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingTop: 24,
    backgroundColor: COLORS.surface,
  },

  container: {
    height: 58,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    elevation: 3,
  },

  button: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 26,
    position: 'relative',
  },

  pressed: {
    opacity: 0.5,
  },

  title: {
    flex: 1,
    marginLeft: SPACING.xs,
    marginRight: SPACING.xs,
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: '700',
  },

  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.error,
    borderWidth: 1.5,
    borderColor: COLORS.surface,
  },
});

export default AppBar;