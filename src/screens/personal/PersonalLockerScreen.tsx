import AppBar from '../../components/ui/AppBar';
import { AppDrawer } from '../../components/ui/AppDrawer';
import React, { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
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
  VaultDocument,
  VaultFilter,
  VaultSort,
} from '../../types/documents';

import { mockDocuments } from '../../mocks/documents.mock';

import DocumentCard from '../../components/documents/DocumentCard';
import VaultIcon from '../../components/icons/VaultIcon';
import PrimaryButton from '../../components/ui/PrimaryButton';
import SectionLabel from '../../components/ui/SectionLabel';
import StateView from '../../components/ui/StateView';
import { useAuth } from '../../context/AuthContext';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.PERSONAL_LOCKER
>;

type ViewMode = 'list' | 'grid';

const CATEGORIES = [
  'All',
  'Identity',
  'Finance',
  'Medical',
  'Education',
  'Work',
  'Other',
];

const PersonalLockerScreen: React.FC<Props> = ({
  navigation,
}) => {
  const { logout } = useAuth();

  const [documents, setDocuments] = useState<VaultDocument[]>(
    mockDocuments.filter(document => document.owner === 'me'),
  );

  const [query, setQuery] = useState('');
  const [filter, setFilter] =
    useState<VaultFilter>('all');

  const [sort, setSort] =
    useState<VaultSort>('recent');

  const [category, setCategory] =
    useState('All');

  const [viewMode, setViewMode] =
    useState<ViewMode>('list');

  const [selected, setSelected] =
    useState<string[]>([]);

  const [filterOpen, setFilterOpen] =
    useState(false);
 const [drawerVisible, setDrawerVisible] =
  useState(false);
  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await logout();
            navigation.replace(ROUTES.LOGIN);
          },
        },
      ],
    );
  };
const handleDrawerNavigate = (route: string) => {
  if (route === ROUTES.PERSONAL_LOCKER) {
    return;
  }

  if (route === ROUTES.FAMILY_LOCKER) {
    navigation.navigate(ROUTES.FAMILY_LOCKER);
    return;
  }

  if (route === ROUTES.CHANGE_PASSWORD) {
    navigation.navigate(ROUTES.CHANGE_PASSWORD);
    return;
  }

  Alert.alert(
    route,
    'This section will be connected when its screen is added to the project.',
  );
};
  const visibleDocuments = useMemo(() => {
    const normalizedQuery =
      query.trim().toLowerCase();

    const filtered = documents.filter(document => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        document.name.toLowerCase().includes(normalizedQuery) ||
        document.category.toLowerCase().includes(normalizedQuery) ||
        document.tags.some(tag =>
          tag.toLowerCase().includes(normalizedQuery),
        );

      const matchesCategory =
        category === 'All' ||
        document.category.toLowerCase() ===
          category.toLowerCase();

      const expiryDays = document.expiresAt
        ? Math.ceil(
            (new Date(document.expiresAt).getTime() -
              Date.now()) /
              86400000,
          )
        : null;

      const matchesFilter =
        filter === 'all' ||
        (filter === 'verified' &&
          document.status === 'verified') ||
        (filter === 'expiring' &&
          expiryDays !== null &&
          expiryDays >= 0 &&
          expiryDays <= 30) ||
        (filter === 'shared' &&
          document.owner !== 'me') ||
        (filter === 'recent' &&
          Date.now() -
            new Date(document.updatedAt).getTime() <=
            7 * 86400000);

      return (
        matchesQuery &&
        matchesCategory &&
        matchesFilter
      );
    });

    return [...filtered].sort((a, b) => {
      if (sort === 'name') {
        return a.name.localeCompare(b.name);
      }

      if (sort === 'expiry') {
        return (
          (a.expiresAt
            ? new Date(a.expiresAt).getTime()
            : Number.MAX_SAFE_INTEGER) -
          (b.expiresAt
            ? new Date(b.expiresAt).getTime()
            : Number.MAX_SAFE_INTEGER)
        );
      }

      if (sort === 'size') {
        return a.size.localeCompare(b.size);
      }

      return (
        new Date(b.updatedAt).getTime() -
        new Date(a.updatedAt).getTime()
      );
    });
  }, [
    documents,
    filter,
    query,
    sort,
    category,
  ]);

  const toggleSelected = (id: string) => {
    setSelected(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id],
    );
  };

  const cycleSort = () => {
    setSort(current => {
      if (current === 'recent') {
        return 'name';
      }

      if (current === 'name') {
        return 'expiry';
      }

      if (current === 'expiry') {
        return 'size';
      }

      return 'recent';
    });
  };

  const openUpload = () => {
    navigation.navigate(ROUTES.DOCUMENT_UPLOAD);
  };

  const openDocument = (documentId: string) => {
    navigation.navigate(
      ROUTES.DOCUMENT_DETAIL,
      { documentId },
    );
  };

  const deleteSelected = () => {
    if (selected.length === 0) {
      return;
    }

    Alert.alert(
      'Delete documents',
      `Delete ${selected.length} selected document${
        selected.length > 1 ? 's' : ''
      }?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setDocuments(current =>
              current.filter(
                document =>
                  !selected.includes(document.id),
              ),
            );
            setSelected([]);
          },
        },
      ],
    );
  };

  const moveSelectedToFamily = () => {
    if (selected.length === 0) {
      return;
    }

    Alert.alert(
      'Move to Family Locker',
      `Move ${selected.length} selected document${
        selected.length > 1 ? 's' : ''
      } to the Family Locker?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Continue',
          onPress: () => {
            setDocuments(current =>
              current.filter(
                document =>
                  !selected.includes(document.id),
              ),
            );
            setSelected([]);

            navigation.navigate(
              ROUTES.FAMILY_LOCKER,
            );
          },
        },
      ],
    );
  };

  const renderDocument = ({
    item,
  }: {
    item: VaultDocument;
  }) => (
    <View
      style={
        viewMode === 'grid'
          ? styles.gridItem
          : styles.item
      }
    >
      <DocumentCard
        document={item}
        selected={selected.includes(item.id)}
        onPress={() => openDocument(item.id)}
        onLongPress={() =>
          toggleSelected(item.id)
        }
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
   <AppBar
  title="Personal Locker"
  onMenuPress={() => setDrawerVisible(true)}
  onNotificationPress={() =>
    Alert.alert(
      'Notifications',
      'Notification center will be connected when the backend is available.',
    )
  }
/>

<AppDrawer
  visible={drawerVisible}
  onClose={() => setDrawerVisible(false)}
  onNavigate={handleDrawerNavigate}
  onLogout={handleLogout}
  activeRoute={ROUTES.PERSONAL_LOCKER}
/>

      <FlatList
        data={visibleDocuments}
        keyExtractor={item => item.id}
        numColumns={viewMode === 'grid' ? 2 : 1}
        key={viewMode}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <>
            <View style={styles.vaultBanner}>
              <View style={styles.shield}>
                <VaultIcon
                  name="shield"
                  size={30}
                  color={COLORS.success}
                />
              </View>

              <View style={styles.bannerText}>
                <Text style={styles.bannerTitle}>
                  Vault protected
                </Text>

                <Text style={styles.bannerSub}>
                  Your personal documents are secured
                </Text>
              </View>

              <VaultIcon
                name="check"
                size={20}
                color={COLORS.success}
              />
            </View>

            <View style={styles.search}>
              <VaultIcon
                name="search"
                size={20}
                color={COLORS.textMuted}
              />

              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search your documents"
                placeholderTextColor={
                  COLORS.textMuted
                }
                style={styles.searchText}
                returnKeyType="search"
              />

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Toggle filters"
                onPress={() =>
                  setFilterOpen(current => !current)
                }
                style={styles.filterButton}
              >
                <VaultIcon
                  name="filter"
                  size={20}
                  color={
                    filter !== 'all'
                      ? COLORS.primary
                      : COLORS.textMuted
                  }
                />
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Toggle list or grid"
                onPress={() =>
                  setViewMode(current =>
                    current === 'list'
                      ? 'grid'
                      : 'list',
                  )
                }
                style={styles.filterButton}
              >
                <VaultIcon
                  name={
                    viewMode === 'list'
                      ? 'file'
                      : 'more'
                  }
                  size={20}
                  color={COLORS.primary}
                />
              </Pressable>
            </View>

            <View style={styles.categorySection}>
              <SectionLabel>
                Categories
              </SectionLabel>

              <FlatList
                horizontal
                data={CATEGORIES}
                keyExtractor={item => item}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryRow}
                renderItem={({ item }) => {
                  const active =
                    category === item;

                  return (
                    <Pressable
                      onPress={() =>
                        setCategory(item)
                      }
                      style={[
                        styles.categoryChip,
                        active &&
                          styles.activeCategoryChip,
                      ]}
                    >
                      <Text
                        style={[
                          styles.categoryText,
                          active &&
                            styles.activeCategoryText,
                        ]}
                      >
                        {item}
                      </Text>
                    </Pressable>
                  );
                }}
              />
            </View>

            {filterOpen ? (
              <View style={styles.filterPanel}>
                {(
                  [
                    'all',
                    'verified',
                    'expiring',
                    'shared',
                    'recent',
                  ] as VaultFilter[]
                ).map(item => {
                  const active =
                    filter === item;

                  return (
                    <Pressable
                      key={item}
                      onPress={() => {
                        setFilter(item);
                        setFilterOpen(false);
                      }}
                      style={[
                        styles.filterChip,
                        active &&
                          styles.activeChip,
                      ]}
                    >
                      <Text
                        style={[
                          styles.filterText,
                          active &&
                            styles.activeFilterText,
                        ]}
                      >
                        {item === 'all'
                          ? 'All documents'
                          : item
                              .charAt(0)
                              .toUpperCase() +
                            item.slice(1)}
                      </Text>
                    </Pressable>
                  );
                })}

                <Pressable
                  onPress={cycleSort}
                  style={styles.sortRow}
                >
                  <VaultIcon
                    name="sort"
                    size={16}
                    color={COLORS.primary}
                  />

                  <Text style={styles.sortText}>
                    Sort: {sort}
                  </Text>
                </Pressable>
              </View>
            ) : null}

            <SectionLabel
              action={
                <Text style={styles.count}>
                  {visibleDocuments.length} documents
                </Text>
              }
            >
              My secure collection
            </SectionLabel>
          </>
        }
        ListEmptyComponent={
          <StateView
            mode="empty"
            actionLabel="Add a document"
            onAction={openUpload}
          />
        }
        renderItem={renderDocument}
      />

      {selected.length > 0 ? (
        <View style={styles.actionBar}>
          <Text style={styles.selectedText}>
            {selected.length} selected
          </Text>

          <PrimaryButton
            label="Move"
            icon="people"
            onPress={moveSelectedToFamily}
            variant="secondary"
            style={styles.actionButton}
          />

          <PrimaryButton
            label="Delete"
            icon="trash"
            onPress={deleteSelected}
            variant="danger"
            style={styles.actionButton}
          />
        </View>
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  list: {
    padding: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: 120,
  },

  headerActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },

  iconButton: {
    width: 42,
    height: 42,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primaryDark,
  },

  vaultBanner: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    ...SHADOWS.medium,
  },

  shield: {
    width: 52,
    height: 52,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:
      'rgba(16,185,129,0.16)',
  },

  bannerText: {
    flex: 1,
  },

  bannerTitle: {
    color: COLORS.textInverse,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    fontSize: TYPOGRAPHY.fontSize.md,
  },

  bannerSub: {
    color: COLORS.secondaryLight,
    fontSize: TYPOGRAPHY.fontSize.xs,
    marginTop: SPACING.xs,
  },

  search: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.md,
    minHeight: 50,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },

  searchText: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.md,
  },

  filterButton: {
    padding: SPACING.xs,
  },

  categorySection: {
    marginTop: SPACING.md,
  },

  categoryRow: {
    paddingVertical: SPACING.xs,
    gap: SPACING.xs,
  },

  categoryChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.divider,
  },

  activeCategoryChip: {
    backgroundColor: COLORS.primary,
  },

  categoryText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  activeCategoryText: {
    color: COLORS.textInverse,
  },

  filterPanel: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm,
    marginTop: SPACING.sm,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  filterChip: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.divider,
  },

  activeChip: {
    backgroundColor: COLORS.primary,
  },

  filterText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  activeFilterText: {
    color: COLORS.textInverse,
  },

  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    padding: SPACING.xs,
  },

  sortText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },

  count: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.xs,
  },

  item: {
    marginBottom: SPACING.sm,
  },

  gridItem: {
    width: '50%',
    paddingHorizontal: SPACING.xs,
    marginBottom: SPACING.sm,
  },

  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.md,
    paddingBottom: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },

  selectedText: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    flex: 1,
  },

  actionButton: {
    paddingHorizontal: SPACING.md,
  },
});

export default PersonalLockerScreen;