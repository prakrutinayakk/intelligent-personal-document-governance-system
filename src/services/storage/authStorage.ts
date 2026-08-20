/**
 * Document Vault - Authentication Storage Service (TypeScript)
 *
 * File Location: src/services/storage/authStorage.ts
 * Purpose: Reusable AsyncStorage helpers for persisting and clearing authentication sessions.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthUser } from '../../types/auth';

const TOKEN_STORAGE_KEY = '@document_vault:auth_token';
const USER_STORAGE_KEY = '@document_vault:auth_user';

const isAuthUser = (value: unknown): value is AuthUser => {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const user = value as AuthUser;

  return (
    typeof user.id === 'string' &&
    typeof user.fullName === 'string' &&
    typeof user.email === 'string' &&
    (user.mobileNumber === undefined ||
      typeof user.mobileNumber === 'string')
  );
};

/** Persists the current authentication token. */
export const saveToken = async (token: string): Promise<void> => {
  if (!token.trim()) {
    throw new Error('Authentication token is required.');
  }

  try {
    await AsyncStorage.setItem(TOKEN_STORAGE_KEY, token);
  } catch {
    throw new Error('Unable to save the authentication session.');
  }
};

/** Retrieves the persisted authentication token, if available. */
export const getToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    throw new Error('Unable to restore the authentication session.');
  }
};

/** Removes the persisted authentication token. */
export const removeToken = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    throw new Error('Unable to remove the authentication token.');
  }
};

/** Persists the authenticated user profile. */
export const saveUser = async (user: AuthUser): Promise<void> => {
  if (!isAuthUser(user)) {
    throw new Error('A valid authenticated user is required.');
  }

  try {
    await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  } catch {
    throw new Error('Unable to save the user profile.');
  }
};

/** Retrieves the persisted authenticated user profile, if available. */
export const getUser = async (): Promise<AuthUser | null> => {
  try {
    const storedUser = await AsyncStorage.getItem(USER_STORAGE_KEY);
    const parsedUser: unknown = storedUser
      ? JSON.parse(storedUser)
      : null;

    return isAuthUser(parsedUser) ? parsedUser : null;
  } catch {
    throw new Error('Unable to restore the user profile.');
  }
};

/** Removes the persisted authenticated user profile. */
export const removeUser = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(USER_STORAGE_KEY);
  } catch {
    throw new Error('Unable to remove the user profile.');
  }
};

/** Clears all persisted values associated with the current authentication session. */
export const clearSession = async (): Promise<void> => {
  try {
    await Promise.all([
      AsyncStorage.removeItem(TOKEN_STORAGE_KEY),
      AsyncStorage.removeItem(USER_STORAGE_KEY),
    ]);
  } catch {
    throw new Error('Unable to clear the authentication session.');
  }
};