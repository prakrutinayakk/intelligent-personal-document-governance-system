jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(),
  getItem: jest.fn(),
  removeItem: jest.fn(),
}));

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  clearSession,
  getToken,
  getUser,
  saveToken,
  saveUser,
} from '../src/services/storage/authStorage';
import { AuthUser } from '../src/types/auth';

const storageMock = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

const user: AuthUser = {
  id: 'user-1',
  fullName: 'Document Vault User',
  email: 'member@example.com',
  mobileNumber: '9876543210',
};

describe('authentication storage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('persists and restores a valid token and user', async () => {
    storageMock.getItem
      .mockResolvedValueOnce('session-token')
      .mockResolvedValueOnce(JSON.stringify(user));

    await saveToken('session-token');
    await saveUser(user);

    expect(await getToken()).toBe('session-token');
    expect(await getUser()).toEqual(user);
  });

  it('clears all session keys together', async () => {
    await clearSession();

    expect(storageMock.removeItem).toHaveBeenCalledWith(
      '@document_vault:auth_token',
    );

    expect(storageMock.removeItem).toHaveBeenCalledWith(
      '@document_vault:auth_user',
    );
  });
});