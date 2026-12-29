import React, { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../api/services';
import type { Role, User } from '../types';

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isManager: boolean;
  isCustomer: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (payload: {
    fullName: string;
    email: string;
    password: string;
    phone?: string;
    role?: Role;
  }) => Promise<User>;
  logout: () => void;
  updateUserState: (updated: User) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('stayease_token'));
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem('stayease_user');
    try {
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem('stayease_token', token);
    } else {
      localStorage.removeItem('stayease_token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('stayease_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('stayease_user');
    }
  }, [user]);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res = await authApi.login(email, password);
      setToken(res.token);
      setUser(res.user);
      return res.user;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload: {
    fullName: string;
    email: string;
    password: string;
    phone?: string;
    role?: Role;
  }) => {
    setLoading(true);
    try {
      const res = await authApi.register(payload);
      setToken(res.token);
      setUser(res.user);
      return res.user;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('stayease_token');
    localStorage.removeItem('stayease_user');
  };

  const updateUserState = (updated: User) => setUser(updated);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token && user),
        isAdmin: user?.role === 'ADMIN',
        isManager: user?.role === 'HOTEL_MANAGER' || user?.role === 'ADMIN',
        isCustomer: user?.role === 'CUSTOMER',
        loading,
        login,
        register,
        logout,
        updateUserState,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
