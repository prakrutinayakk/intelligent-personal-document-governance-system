import React, { useState } from 'react';
import {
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

import { VaultDocument } from '../../types/documents';

import { mockDocuments } from '../../mocks/documents.mock';

import {
  formatDocumentType,
  getExpiryLabel,
} from '../../utils/formatters';

import VaultIcon from '../../components/icons/VaultIcon';
import DocumentCard from '../../components/documents/DocumentCard';
import PrimaryButton from '../../components/ui/PrimaryButton';
import ScreenHeader from '../../components/ui/ScreenHeader';
import SectionLabel from '../../components/ui/SectionLabel';
import StatusBadge from '../../components/ui/StatusBadge';
import StateView from '../../components/ui/StateView';
import VaultInput from '../../components/ui/VaultInput';

type UploadProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.DOCUMENT_UPLOAD
>;

type DetailProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.DOCUMENT_DETAIL
>;

type PreviewProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.DOCUMENT_PREVIEW
>;

type MetadataProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.DOCUMENT_METADATA_EDIT
>;

const getDocument = (
  id: string,
): VaultDocument => {
  return (
    mockDocuments.find(
      item => item.id === id,
    ) || mockDocuments[0]
  );
};

/* -------------------------------------------------------------------------- */
/* Document Upload                                                            */
/* -------------------------------------------------------------------------- */

export const DocumentUploadScreen: React.FC<
  UploadProps
> = ({ navigation }) => {
  const [uploaded, setUploaded] =
    useState(false);

  if (uploaded) {
    return (
      <SafeAreaView style={styles.safe}>
        <StateView
          mode="success"
          title="Document secured"
          message="Your document was added to your personal locker and is ready for verification."
          actionLabel="View my locker"
          onAction={() =>
            navigation.navigate(
              ROUTES.PERSONAL_LOCKER,
            )
          }
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader
        title="Add to locker"
        subtitle="Secure a new document"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
      >
        <Pressable
          onPress={() => setUploaded(true)}
          style={styles.dropzone}
        >
          <View style={styles.uploadCircle}>
            <VaultIcon
              name="upload"
              size={28}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.dropTitle}>
            Tap to choose a document
          </Text>

          <Text style={styles.dropSub}>
            PDF, image, DOCX or XLSX up to 25 MB
          </Text>
        </Pressable>

        <Text style={styles.or}>
          or
        </Text>

        <PrimaryButton
          label="Take a photo"
          icon="image"
          onPress={() => setUploaded(true)}
          variant="outline"
        />

        <SectionLabel>
          Security checklist
        </SectionLabel>

        <View style={styles.checklist}>
          {[
            'Encrypted while stored',
            'You control who can access it',
            'Expiry reminders included',
          ].map(item => (
            <View
              key={item}
              style={styles.checkItem}
            >
              <VaultIcon
                name="check"
                size={16}
                color={COLORS.success}
              />

              <Text
                style={styles.checkItemText}
              >
                {item}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

/* -------------------------------------------------------------------------- */
/* Document Details                                                           */
/* -------------------------------------------------------------------------- */

export const DocumentDetailsScreen: React.FC<
  DetailProps
> = ({ navigation, route }) => {
  const document = getDocument(
    route.params.documentId,
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader
        title="Document details"
        onBack={() => navigation.goBack()}
        right={
         <Pressable
  accessibilityRole="button"
  accessibilityLabel="Edit document details"
  hitSlop={12}
  style={{
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  }}
  onPress={() =>
    navigation.navigate(
      ROUTES.DOCUMENT_METADATA_EDIT,
      {
        documentId: document.id,
      },
    )
  }
>
  <VaultIcon
    name="edit"
    size={22}
    color={COLORS.primaryDark}
  />
</Pressable> 
        }
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
      >
        <DocumentCard
          document={document}
          onPress={() =>
            navigation.navigate(
              ROUTES.DOCUMENT_PREVIEW,
              {
                documentId: document.id,
              },
            )
          }
        />

        <View style={styles.statusCard}>
          <View style={styles.statusIcon}>
            <VaultIcon
              name="shield"
              size={22}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.statusText}>
            <Text style={styles.statusTitle}>
              Verification status
            </Text>

            <Text style={styles.statusSub}>
              Scanned and protected in your vault
            </Text>
          </View>

          <StatusBadge
            status={document.status}
          />
        </View>

        <SectionLabel>
          About this document
        </SectionLabel>

        <View style={styles.infoCard}>
          <InfoRow
            label="Category"
            value={document.category}
            icon="file"
          />

          <InfoRow
            label="Owner"
            value={document.ownerName}
            icon="person"
          />

          <InfoRow
            label="Permission"
            value={
              document.permission === 'owner'
                ? 'Full control'
                : 'View only'
            }
            icon="lock"
          />

          <InfoRow
            label="Expiry"
            value={getExpiryLabel(
              document.expiresAt,
            )}
            icon="calendar"
            last
          />
        </View>

        <SectionLabel>
          Notes
        </SectionLabel>

        <Text style={styles.description}>
          {document.description}
        </Text>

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

interface InfoRowProps {
  label: string;
  value: string;
  icon:
    | 'file'
    | 'person'
    | 'lock'
    | 'calendar';
  last?: boolean;
}

const InfoRow: React.FC<InfoRowProps> = ({
  label,
  value,
  icon,
  last = false,
}) => (
  <View
    style={[
      styles.infoRow,
      last && styles.lastInfoRow,
    ]}
  >
    <VaultIcon
      name={icon}
      size={18}
      color={COLORS.textMuted}
    />

    <Text style={styles.infoLabel}>
      {label}
    </Text>

    <Text style={styles.infoValue}>
      {value}
    </Text>
  </View>
);

/* -------------------------------------------------------------------------- */
/* Document Preview                                                           */
/* -------------------------------------------------------------------------- */

export const DocumentPreviewScreen: React.FC<
  PreviewProps
> = ({ navigation, route }) => {
  const document = getDocument(
    route.params.documentId,
  );

  const pageCount = document.pages || 1;

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader
        title="Secure preview"
        subtitle={`${formatDocumentType(
          document.type,
        )} • ${pageCount} ${
          pageCount === 1
            ? 'page'
            : 'pages'
        }`}
        onBack={() => navigation.goBack()}
        right={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Download document"
            onPress={() => undefined}
          >
            <VaultIcon
              name="download"
              size={22}
              color={COLORS.primaryDark}
            />
          </Pressable>
        }
      />

      <View style={styles.preview}>
        <View style={styles.previewPage}>
          <View
            style={[
              styles.imagePlaceholder,
              {
                backgroundColor:
                  document.color,
              },
            ]}
          >
            <VaultIcon
              name={
                document.type === 'image'
                  ? 'image'
                  : document.type === 'pdf'
                    ? 'pdf'
                    : 'file'
              }
              size={50}
              color={COLORS.primaryDark}
            />
          </View>

          <Text
            style={styles.previewName}
          >
            {document.name}
          </Text>

          <Text
            style={styles.previewHint}
          >
            Secure preview placeholder
          </Text>
        </View>
      </View>

      <View style={styles.previewFooter}>
        <VaultIcon
          name="lock"
          size={16}
          color={COLORS.primary}
        />

        <Text style={styles.secureText}>
          Protected preview • Only you can
          see this
        </Text>
      </View>
    </SafeAreaView>
  );
};

/* -------------------------------------------------------------------------- */
/* Document Metadata Edit                                                     */
/* -------------------------------------------------------------------------- */

export const DocumentMetadataEditScreen: React.FC<
  MetadataProps
> = ({ navigation, route }) => {
  const document = getDocument(
    route.params.documentId,
  );

  const [name, setName] =
    useState(document.name);

  const [category, setCategory] =
    useState(document.category);

  const [description, setDescription] =
    useState(document.description);

  const [saved, setSaved] =
    useState(false);

  if (saved) {
    return (
      <SafeAreaView style={styles.safe}>
        <StateView
          mode="success"
          title="Details updated"
          message="Your document metadata has been secured."
          actionLabel="Back to document"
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
        title="Edit details"
        subtitle="Keep your vault organized"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
      >
        <VaultInput
          label="Document name"
          value={name}
          onChangeText={setName}
          icon="file"
        />

        <VaultInput
          label="Category"
          value={category}
          onChangeText={setCategory}
          icon="filter"
          containerStyle={styles.inputSpacing}
        />

        <VaultInput
          label="Description"
          value={description}
          onChangeText={setDescription}
          icon="edit"
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          containerStyle={styles.inputSpacing}
        />

        <View style={styles.ownerNotice}>
          <VaultIcon
            name="lock"
            size={18}
            color={COLORS.primary}
          />

          <Text style={styles.ownerText}>
            Only the document owner can edit
            these details.
          </Text>
        </View>

        <PrimaryButton
          label="Save changes"
          onPress={() => setSaved(true)}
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

  scroll: {
    padding: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xxxl,
  },

  dropzone: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.xl,
    minHeight: 230,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.infoBg,
    padding: SPACING.lg,
  },

  uploadCircle: {
    width: 64,
    height: 64,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
    ...SHADOWS.subtle,
  },

  dropTitle: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  dropSub: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },

  or: {
    color: COLORS.textMuted,
    textAlign: 'center',
    paddingVertical: SPACING.md,
  },

  checklist: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },

  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  checkItemText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.md,
    flex: 1,
  },

  statusCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    marginTop: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  statusIcon: {
    width: 42,
    height: 42,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.infoBg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusText: {
    flex: 1,
  },

  statusTitle: {
    color: COLORS.textPrimary,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    fontSize: TYPOGRAPHY.fontSize.sm,
  },

  statusSub: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.xs,
    marginTop: 3,
  },

  infoCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.md,
  },

  infoRow: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },

  lastInfoRow: {
    borderBottomWidth: 0,
  },

  infoLabel: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    flex: 1,
  },

  infoValue: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    maxWidth: 170,
    textAlign: 'right',
  },

  description: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.md,
    lineHeight:
      TYPOGRAPHY.fontSize.md *
      TYPOGRAPHY.lineHeight.relaxed,
  },

  button: {
    marginTop: SPACING.xl,
  },

  inputSpacing: {
    marginTop: SPACING.md,
  },

  preview: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
    backgroundColor: COLORS.infoBg,
  },

  previewPage: {
    backgroundColor: COLORS.surface,
    minHeight: 440,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.medium,
  },

  imagePlaceholder: {
    width: '100%',
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.md,
  },

  previewName: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    textAlign: 'center',
    marginTop: SPACING.lg,
  },

  previewHint: {
    color: COLORS.textMuted,
    marginTop: SPACING.sm,
  },

  previewFooter: {
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.surface,
  },

  secureText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.xs,
  },

  ownerNotice: {
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.infoBg,
    flexDirection: 'row',
    gap: SPACING.sm,
    alignItems: 'center',
    marginTop: SPACING.lg,
  },

  ownerText: {
    color: COLORS.accent,
    flex: 1,
    fontSize: TYPOGRAPHY.fontSize.xs,
  },
});

export default DocumentDetailsScreen;