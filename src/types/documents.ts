export type DocumentType =
  | 'pdf'
  | 'image'
  | 'word'
  | 'spreadsheet'
  | 'other';

export type DocumentStatus =
  | 'verified'
  | 'pending'
  | 'expired';

export type DocumentOwner =
  | 'me'
  | 'family'
  | 'shared';

export type PermissionLevel =
  | 'owner'
  | 'editor'
  | 'viewer';

export interface VaultDocument {
  id: string;
  name: string;
  type: DocumentType;
  size: string;
  updatedAt: string;
  createdAt: string;
  expiresAt?: string;
  status: DocumentStatus;
  owner: DocumentOwner;
  ownerName: string;
  category: string;
  description: string;
  tags: string[];
  permission: PermissionLevel;
  pages?: number;
  mimeType: string;
  color: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  email: string;
  initials: string;
  relationship: string;
  role: 'admin' | 'member' | 'viewer';
  documentCount: number;
  joinedAt: string;
  isPending?: boolean;
}

export interface FamilyInvite {
  email: string;
  relationship: string;
  permission: PermissionLevel;
  message?: string;
}

export type VaultFilter =
  | 'all'
  | 'verified'
  | 'expiring'
  | 'shared'
  | 'recent';

export type VaultSort =
  | 'recent'
  | 'name'
  | 'expiry'
  | 'size';