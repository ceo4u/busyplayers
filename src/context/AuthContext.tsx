import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface AuthUser {
  id: number;
  role: 'pending' | 'athlete' | 'coach' | 'academy';
  name?: string;
  fullName: string;
  username?: string | null;
  email: string;
  sportCategory?: string | null;
  sport: string;
  level?: string | null;
  gradYear: string | null;
  programLevel: string | null;
  city?: string | null;
  country?: string | null;
  creditBalance?: number;
  createdAt: string;
  lastLoginAt: string | null;
}

const TOKEN_STORAGE_KEY = 'bp_auth_token';

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  setUser: React.Dispatch<React.SetStateAction<AuthUser | null>>;
  setAuthSession: (user: AuthUser | null, token?: string | null) => void;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function readStoredToken(): string | null {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStoredToken(token: string | null): void {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(() => readStoredToken());
  const [loading, setLoading] = useState(true);

  const setAuthSession = useCallback((nextUser: AuthUser | null, nextToken?: string | null) => {
    setUser(nextUser);
    if (nextToken !== undefined) {
      setToken(nextToken);
      writeStoredToken(nextToken);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const storedToken = readStoredToken();
      const headers: Record<string, string> = {};
      if (storedToken) {
        headers.Authorization = `Bearer ${storedToken}`;
      }

      const res = await fetch('/api/auth/me', {
        credentials: 'include',
        headers,
      });

      if (res.ok) {
        const data = await res.json();
        setUser(data.user ?? null);
      } else {
        setUser(null);
        setToken(null);
        writeStoredToken(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } finally {
      setUser(null);
      setToken(null);
      writeStoredToken(null);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, token, loading, setUser, setAuthSession, refreshUser, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
