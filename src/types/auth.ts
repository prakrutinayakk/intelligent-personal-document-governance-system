/**
 * Document Vault - Authentication Domain Types (TypeScript)
 *
 * File Location: src/types/auth.ts
 * Purpose: Shared authentication contracts used by API, storage, and context layers.
 */

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  mobileNumber?: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
}
