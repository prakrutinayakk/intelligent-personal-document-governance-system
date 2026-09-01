import {
  mockDocuments,
  mockFamilyMembers,
} from './documents.mock';

import {
  FamilyInvite,
  FamilyMember,
  VaultDocument,
} from '../types/documents';

export interface Module2MockService {
  listDocuments: () => Promise<VaultDocument[]>;
  getDocument: (id: string) => Promise<VaultDocument | undefined>;
  listFamilyMembers: () => Promise<FamilyMember[]>;
  inviteFamilyMember: (invite: FamilyInvite) => Promise<FamilyMember>;
}

export const module2MockService: Module2MockService = {
  listDocuments: async () => mockDocuments,

  getDocument: async (id: string) =>
    mockDocuments.find(document => document.id === id),

  listFamilyMembers: async () => mockFamilyMembers,

  inviteFamilyMember: async (invite: FamilyInvite) => ({
    id: `invite-${Date.now()}`,
    name: invite.email.split('@')[0],
    email: invite.email,
    initials: invite.email
      .slice(0, 2)
      .toUpperCase(),
    relationship: invite.relationship,
    role: invite.permission === 'viewer'
      ? 'viewer'
      : 'member',
    documentCount: 0,
    joinedAt: new Date().toISOString(),
    isPending: true,
  }),
};

export const MODULE_2_MOCK_NOTICE =
  'Demo data only. Replace module2MockService with your backend API calls.';