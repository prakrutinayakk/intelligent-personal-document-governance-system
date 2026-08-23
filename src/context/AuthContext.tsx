/**
 * Document Vault - Authentication Context (TypeScript)
 *
 * File Location: src/context/AuthContext.tsx
 * Purpose: Provides application-wide authentication state, persistence, and session restoration.
 */

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  clearSession,
  getToken,
  getUser,
  saveToken,
  saveUser,
} from '../services/storage/authStorage';
import { AuthSession, AuthUser } from '../types/auth';

export interface AuthContextValue {
  isAuthenticated: boolean;
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (session: AuthSession) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  // Authentication Session States
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const resetAuthState = useCallback(() => {
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  // Restore persisted session when the application starts
  const restoreSession = useCallback(async () => {
    setLoading(true);

    try {
      const [storedToken, storedUser] = await Promise.all([getToken(), getUser()]);

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(storedUser);
        setIsAuthenticated(true);
      } else {
        await clearSession();
        resetAuthState();
      }
    } catch {
      resetAuthState();
    } finally {
      setLoading(false);
    }
  }, [resetAuthState]);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  // Persist and expose the active authentication session
  const login = useCallback(
    async ({ token: sessionToken, user: authenticatedUser }: AuthSession) => {
      setLoading(true);

      try {
        await Promise.all([saveToken(sessionToken), saveUser(authenticatedUser)]);
        setToken(sessionToken);
        setUser(authenticatedUser);
        setIsAuthenticated(true);
      } catch (error) {
        try {
          await clearSession();
        } catch {
          // In-memory state still resets when storage cleanup is unavailable.
        }

        resetAuthState();
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [resetAuthState],
  );

  // Clear persistent storage and reset in-memory authentication state
  const logout = useCallback(async () => {
    setLoading(true);

    try {
      await clearSession();
    } finally {
      resetAuthState();
      setLoading(false);
    }
  }, [resetAuthState]);

  const contextValue = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated,
      user,
      token,
      loading,
      login,
      logout,
      restoreSession,
    }),
    [isAuthenticated, user, token, loading, login, logout, restoreSession],
  );

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

/** Provides typed access to the active authentication session. */
export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }

  return context;
};

export default AuthContext;
