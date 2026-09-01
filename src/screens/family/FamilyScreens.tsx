import React, { useState } from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  BORDER_RADIUS,
  COLORS,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/theme';

import {
  ROUTES,
  RootStackParamList,
} from '../../constants/routes';

import {
  FamilyMember,
  VaultDocument,
} from '../../types/documents';

import {
  mockDocuments,
  mockFamilyMembers,
} from '../../mocks/documents.mock';

import DocumentCard from '../../components/documents/DocumentCard';
import VaultIcon from '../../components/icons/VaultIcon';
import PrimaryButton from '../../components/ui/PrimaryButton';
import ScreenHeader from '../../components/ui/ScreenHeader';
import SectionLabel from '../../components/ui/SectionLabel';
import StateView from '../../components/ui/StateView';
import StatusBadge from '../../components/ui/StatusBadge';
import VaultInput from '../../components/ui/VaultInput';

type FamilyLockerProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.FAMILY_LOCKER
>;

type FamilyInviteProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.FAMILY_INVITE
>;

type FamilyMembersProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.FAMILY_MEMBERS
>;

type ManageFamilyProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.MANAGE_FAMILY
>;

type FamilyDocumentProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.FAMILY_DOCUMENT_DETAIL
>;

const familyDocuments = mockDocuments.filter(
  document => document.owner !== 'me',
);

/* -------------------------------------------------------------------------- */
/* Family Locker                                                             */
/* -------------------------------------------------------------------------- */

export const FamilyLockerScreen: React.FC<
  FamilyLockerProps
> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader
        title="Family Locker"
        subtitle="Shared, with permission."
onBack={() => navigation.goBack()}
        right={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Family members"
            onPress={() =>
              navigation.navigate(
                ROUTES.FAMILY_MEMBERS,
              )
            }
          >
            <VaultIcon
              name="people"
              size={22}
              color={COLORS.primaryDark}
            />
          </Pressable>
        }
      />

      <FlatList
        data={familyDocuments}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <>
            <View style={styles.familyBanner}>
              <View style={styles.familyIcon}>
                <VaultIcon
                  name="people"
                  size={28}
                  color={COLORS.textInverse}
                />
              </View>

              <View style={styles.bannerText}>
                <Text style={styles.bannerTitle}>
                  Morgan family vault
                </Text>

                <Text style={styles.bannerSub}>
                  3 members • You manage access
                </Text>
              </View>

              <VaultIcon
                name="shield"
                size={22}
                color={COLORS.secondaryLight}
              />
            </View>

            <SectionLabel
              action={
                <Text style={styles.count}>
                  {familyDocuments.length} shared documents
                </Text>
              }
            >
              Family documents
            </SectionLabel>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <DocumentCard
              document={item}
              onPress={() =>
                navigation.navigate(
                  ROUTES.FAMILY_DOCUMENT_DETAIL,
                  {
                    documentId: item.id,
                  },
                )
              }
            />
          </View>
        )}
        ListEmptyComponent={
          <StateView
            mode="empty"
            title="No family documents yet"
            message="Invite someone you trust to begin sharing securely."
            actionLabel="Invite family"
            onAction={() =>
              navigation.navigate(
                ROUTES.FAMILY_INVITE,
              )
            }
          />
        }
      />
    </SafeAreaView>
  );
};

/* -------------------------------------------------------------------------- */
/* Family Members                                                             */
/* -------------------------------------------------------------------------- */

export const FamilyMembersScreen: React.FC<
  FamilyMembersProps
> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader
        title="Family members"
        subtitle="Who has access to this locker"
        onBack={() => navigation.goBack()}
        right={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add family member"
            onPress={() =>
              navigation.navigate(
                ROUTES.FAMILY_INVITE,
              )
            }
            style={styles.add}
          >
            <VaultIcon
              name="plus"
              size={22}
              color={COLORS.textInverse}
            />
          </Pressable>
        }
      />

      <FlatList
        data={mockFamilyMembers}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <MemberRow
            member={item}
            onPress={() =>
              navigation.navigate(
                ROUTES.MANAGE_FAMILY,
                {
                  memberId: item.id,
                },
              )
            }
          />
        )}
        ListFooterComponent={
          <View style={styles.tip}>
            <VaultIcon
              name="lock"
              size={18}
              color={COLORS.primaryDark}
            />

            <Text style={styles.tipText}>
              Family members only see documents you
              explicitly share with them.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const MemberRow = ({
  member,
  onPress,
}: {
  member: FamilyMember;
  onPress: () => void;
}): React.ReactElement => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.member,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.avatar}>
        <Text style={styles.initials}>
          {member.initials}
        </Text>
      </View>

      <View style={styles.memberMain}>
        <Text style={styles.memberName}>
          {member.name}
        </Text>

        <Text style={styles.memberMeta}>
          {member.relationship}
          {' • '}
          {member.documentCount} documents
        </Text>

        {member.isPending ? (
          <Text style={styles.pending}>
            Invitation pending
          </Text>
        ) : null}
      </View>

      <StatusBadge
        compact
        status={
          member.role === 'admin'
            ? 'owner'
            : member.role === 'viewer'
              ? 'viewer'
              : 'editor'
        }
      />

      <VaultIcon
        name="chevron"
        size={22}
        color={COLORS.textMuted}
      />
    </Pressable>
  );
};

/* -------------------------------------------------------------------------- */
/* Family Invite                                                              */
/* -------------------------------------------------------------------------- */

export const FamilyInviteScreen: React.FC<
  FamilyInviteProps
> = ({ navigation }) => {
  const [email, setEmail] =
    useState('');

  const [relationship, setRelationship] =
    useState('');

  const [permission, setPermission] =
    useState<'viewer' | 'editor'>(
      'viewer',
    );

  const [sent, setSent] =
    useState(false);

  if (sent) {
    return (
      <SafeAreaView style={styles.safe}>
        <StateView
          mode="success"
          title="Invitation sent"
          message={`Your secure invitation is on its way to ${email}.`}
          actionLabel="Back to family members"
          onAction={() =>
            navigation.navigate(
              ROUTES.FAMILY_MEMBERS,
            )
          }
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader
        title="Invite family"
        subtitle="Share with care"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.inviteIntro}>
          <VaultIcon
            name="people"
            size={30}
            color={COLORS.primaryDark}
          />

          <Text style={styles.introTitle}>
            Add someone you trust
          </Text>

          <Text style={styles.introText}>
            They'll only access the documents and
            permissions you choose.
          </Text>
        </View>

        <VaultInput
          label="Email address"
          placeholder="family@example.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          icon="mail"
        />

        <VaultInput
          label="Relationship"
          placeholder="e.g. Parent, sibling, partner"
          value={relationship}
          onChangeText={setRelationship}
          icon="person"
          containerStyle={styles.inputSpacing}
        />

        <SectionLabel>
          Default permission
        </SectionLabel>

        <View style={styles.permissionRow}>
          {(['viewer', 'editor'] as const).map(
            item => {
              const selected =
                permission === item;

              return (
                <Pressable
                  key={item}
                  onPress={() =>
                    setPermission(item)
                  }
                  style={[
                    styles.permission,
                    selected &&
                      styles.selectedPermission,
                  ]}
                >
                  <VaultIcon
                    name={
                      item === 'viewer'
                        ? 'eye'
                        : 'edit'
                    }
                    size={20}
                    color={
                      selected
                        ? COLORS.primaryDark
                        : COLORS.textSecondary
                    }
                  />

                  <View style={styles.permissionContent}>
                    <Text style={styles.permissionTitle}>
                      {item === 'viewer'
                        ? 'View only'
                        : 'Can edit'}
                    </Text>

                    <Text style={styles.permissionText}>
                      {item === 'viewer'
                        ? 'Can view shared documents'
                        : 'Can view and update shared documents'}
                    </Text>
                  </View>
                </Pressable>
              );
            },
          )}
        </View>

        <PrimaryButton
          label="Send secure invitation"
          icon="mail"
          onPress={() => setSent(true)}
          disabled={
            !email.includes('@') ||
            !relationship.trim()
          }
          style={styles.button}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

/* -------------------------------------------------------------------------- */
/* Manage Family                                                             */
/* -------------------------------------------------------------------------- */

export const ManageFamilyScreen: React.FC<
  ManageFamilyProps
> = ({ navigation, route }) => {
  const [saved, setSaved] =
    useState(false);

  const member =
    mockFamilyMembers.find(
      item => item.id === route.params.memberId,
    ) || mockFamilyMembers[0];

  if (saved) {
    return (
      <SafeAreaView style={styles.safe}>
        <StateView
          mode="success"
          title="Access updated"
          message={`${member.name} now has the updated family vault permissions.`}
          actionLabel="Back to members"
          onAction={() =>
            navigation.goBack()
          }
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader
        title="Manage access"
        subtitle="Family member permissions"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.profile}>
          <View style={styles.avatarLarge}>
            <Text style={styles.initialsLarge}>
              {member.initials}
            </Text>
          </View>

          <Text style={styles.profileName}>
            {member.name}
          </Text>

          <Text style={styles.profileEmail}>
            {member.email}
          </Text>
        </View>

        <SectionLabel>
          Vault permission
        </SectionLabel>

        <View style={styles.manageCard}>
          <StatusBadge status="editor" />

          <Text style={styles.manageText}>
            This member can access documents you
            share with the family locker.
          </Text>

          <Pressable
            onPress={() => undefined}
            style={styles.manageRow}
          >
            <Text style={styles.manageLabel}>
              Change permission
            </Text>

            <VaultIcon
              name="chevron"
              size={22}
              color={COLORS.textMuted}
            />
          </Pressable>

          <Pressable
            onPress={() => setSaved(true)}
            style={styles.manageRow}
          >
            <Text style={styles.manageLabel}>
              Save access changes
            </Text>

            <VaultIcon
              name="check"
              size={20}
              color={COLORS.primaryDark}
            />
          </Pressable>
        </View>

        <PrimaryButton
          label="Remove from family vault"
          icon="trash"
          variant="danger"
          onPress={() => undefined}
          style={styles.button}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

/* -------------------------------------------------------------------------- */
/* Family Document Details                                                    */
/* -------------------------------------------------------------------------- */

export const FamilyDocumentDetailsScreen: React.FC<
  FamilyDocumentProps
> = ({ navigation, route }) => {
  const document: VaultDocument =
    familyDocuments.find(
      item => item.id === route.params.documentId,
    ) || familyDocuments[0];

  if (!document) {
    return (
      <SafeAreaView style={styles.safe}>
        <StateView
          mode="error"
          title="Document unavailable"
          message="This family document could not be found."
          actionLabel="Go back"
          onAction={() => navigation.goBack()}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader
        title="Shared document"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
      >
        <DocumentCard
          document={document}
          onPress={() => undefined}
        />

        <View style={styles.sharedNotice}>
          <VaultIcon
            name="people"
            size={18}
            color={COLORS.info}
          />

          <Text style={styles.sharedText}>
            Shared by {document.ownerName}. Your
            permission:{' '}
            {document.permission === 'viewer'
              ? 'View only'
              : 'Can edit'}.
          </Text>
        </View>

        <SectionLabel>
          Document details
        </SectionLabel>

        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>
            Category
          </Text>

          <Text style={styles.detailValue}>
            {document.category}
          </Text>

          <Text style={styles.detailLabel}>
            Status
          </Text>

          <StatusBadge
            status={document.status}
          />

          <Text style={styles.detailLabel}>
            Notes
          </Text>

          <Text
            style={styles.detailDescription}
          >
            {document.description}
          </Text>
        </View>

        <PrimaryButton
          label="Open secure preview"
          icon="eye"
          onPress={() =>
            navigation.navigate(
              ROUTES.DOCUMENT_PREVIEW,
              {
                documentId: document.id,
              },
            )
          }
          style={styles.button}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

/* -------------------------------------------------------------------------- */
/* Styles                                                                     */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  list: {
    padding: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xxxl,
  },

  scroll: {
    padding: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xxxl,
  },

  familyBanner: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    ...SHADOWS.medium,
  },

  familyIcon: {
    width: 52,
    height: 52,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
  },

  bannerText: {
    flex: 1,
  },

  bannerTitle: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  bannerSub: {
    color: COLORS.secondaryLight,
    fontSize: TYPOGRAPHY.fontSize.xs,
    marginTop: SPACING.xs,
  },

  count: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.xs,
  },

  item: {
    marginBottom: SPACING.sm,
  },

  add: {
    width: 42,
    height: 42,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },

  member: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },

  pressed: {
    opacity: 0.75,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.infoBg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  initials: {
    color: COLORS.accent,
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  memberMain: {
    flex: 1,
  },

  memberName: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  memberMeta: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.xs,
    marginTop: 3,
  },

  pending: {
    color: COLORS.warning,
    fontSize: TYPOGRAPHY.fontSize.xs,
    marginTop: 3,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  tip: {
    backgroundColor: COLORS.infoBg,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginTop: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  tipText: {
    color: COLORS.accent,
    flex: 1,
    fontSize: TYPOGRAPHY.fontSize.xs,
    lineHeight: 18,
  },

  inviteIntro: {
    backgroundColor: COLORS.infoBg,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  introTitle: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    marginTop: SPACING.sm,
  },

  introText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },

  permissionRow: {
    gap: SPACING.sm,
  },

  permission: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  selectedPermission: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.infoBg,
  },

  permissionContent: {
    flex: 1,
  },

  permissionTitle: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  permissionText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.xs,
    marginTop: SPACING.xs,
  },

  button: {
    marginTop: SPACING.lg,
  },

  inputSpacing: {
    marginTop: SPACING.md,
  },

  profile: {
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },

  avatarLarge: {
    width: 76,
    height: 76,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.infoBg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  initialsLarge: {
    color: COLORS.accent,
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  profileName: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    marginTop: SPACING.md,
  },

  profileEmail: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    marginTop: SPACING.xs,
  },

  manageCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
  },

  manageText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },

  manageRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  manageLabel: {
    color: COLORS.textPrimary,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    fontSize: TYPOGRAPHY.fontSize.sm,
  },

  sharedNotice: {
    backgroundColor: COLORS.infoBg,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    flexDirection: 'row',
    gap: SPACING.sm,
    alignItems: 'center',
    marginTop: SPACING.lg,
  },

  sharedText: {
    color: COLORS.accent,
    flex: 1,
    fontSize: TYPOGRAPHY.fontSize.xs,
    lineHeight: 18,
  },

  detailCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    gap: SPACING.sm,
  },

  detailLabel: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.xs,
    marginTop: SPACING.xs,
  },

  detailValue: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  detailDescription: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.md,
    lineHeight: 22,
  },
});

export default FamilyLockerScreen;