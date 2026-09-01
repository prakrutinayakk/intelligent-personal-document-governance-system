import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { COLORS, BORDER_RADIUS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { ROUTES } from '../../constants/routes';
import { VaultIcon, IconName } from '../icons/VaultIcon';

interface AppDrawerProps {
  visible: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
  onLogout: () => void;
  activeRoute?: string;
}

interface DrawerItem {
  label: string;
  icon: IconName;
  route?: string;
  action?: 'logout';
}

const drawerItems: DrawerItem[] = [
  { label: 'Profile', icon: 'person', route: 'Profile' },
  { label: 'Notifications', icon: 'notification', route: 'Notifications' },
  { label: 'Personal Locker', icon: 'shield', route: ROUTES.PERSONAL_LOCKER },
  { label: 'Family Locker', icon: 'people', route: ROUTES.FAMILY_LOCKER },
  { label: 'Change Password', icon: 'key', route: ROUTES.CHANGE_PASSWORD },
  { label: 'Settings', icon: 'settings', route: 'Settings' },
  { label: 'Logout', icon: 'logout', action: 'logout' },
];

export const AppDrawer = ({
  visible,
  onClose,
  onNavigate,
  onLogout,
  activeRoute,
}: AppDrawerProps): React.ReactElement => (
  <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
    <Pressable style={styles.overlay} onPress={onClose}>
      <Pressable style={styles.drawer} onPress={(e) => e.stopPropagation()}>
        <View style={styles.header}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>AM</Text>
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.userName}>Alex Morgan</Text>
            <Text style={styles.userEmail}>alex@example.com</Text>
          </View>
          <Pressable hitSlop={12} onPress={onClose} style={styles.closeBtn}>
            <VaultIcon name="close" size={22} color={COLORS.textSecondary} />
          </Pressable>
        </View>

        <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
          {drawerItems.map((item) => {
            const isActive = item.route === activeRoute;
            const handlePress = () => {
              if (item.action === 'logout') {
                onLogout();
              } else if (item.route) {
                onNavigate(item.route);
              }
              onClose();
            };
            return (
              <Pressable
                key={item.label}
                onPress={handlePress}
                style={({ pressed }) => [
                  styles.item,
                  isActive && styles.activeItem,
                  pressed && styles.pressed,
                ]}
              >
                <VaultIcon
                  name={item.icon}
                  size={22}
                  color={isActive ? COLORS.primary : COLORS.textSecondary}
                />
                <Text
                  style={[
                    styles.itemLabel,
                    isActive && styles.activeLabel,
                    item.action === 'logout' && styles.logoutLabel,
                  ]}
                >
                  {item.label}
                </Text>
                {isActive ? <View style={styles.activeBar} /> : null}
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.footer}>
          <VaultIcon name="shield" size={16} color={COLORS.accent} />
          <Text style={styles.footerText}>DocumentVault v1.0</Text>
        </View>
      </Pressable>
    </Pressable>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
  },
  drawer: {
    width: '82%',
    maxWidth: 340,
    backgroundColor: COLORS.surface,
    paddingTop: SPACING.xxxl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
    gap: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: '800',
  },
  headerInfo: { flex: 1 },
  userName: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: '800',
  },
  userEmail: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.xs,
    marginTop: 2,
  },
  closeBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: { flex: 1 },
  listContent: { paddingVertical: SPACING.sm },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    gap: SPACING.md,
    position: 'relative',
  },
  activeItem: { backgroundColor: COLORS.primaryLight },
  pressed: { opacity: 0.6 },
  itemLabel: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: '600',
  },
  activeLabel: { color: COLORS.primary, fontWeight: '700' },
  logoutLabel: { color: COLORS.error },
  activeBar: {
    position: 'absolute',
    left: 0,
    top: SPACING.xs,
    bottom: SPACING.xs,
    width: 3,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  footerText: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.xs,
  },
});

