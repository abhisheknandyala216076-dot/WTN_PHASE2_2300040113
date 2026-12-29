import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

const TOKEN_KEY = 'capstone_jwt';
const USER_KEY = 'capstone_user';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => {
    const raw = sessionStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  });

  const persistSession = useCallback((authPayload) => {
    const userData = {
      userId: authPayload.userId,
      username: authPayload.username,
      email: authPayload.email,
      fullName: authPayload.fullName,
      role: authPayload.role,
      studentId: authPayload.studentId,
      studentCode: authPayload.studentCode,
    };
    sessionStorage.setItem(TOKEN_KEY, authPayload.token);
    sessionStorage.setItem(USER_KEY, JSON.stringify(userData));
    setToken(authPayload.token);
    setUser(userData);
    return userData;
  }, []);

  const login = useCallback(async (username, password) => {
    const { data } = await api.post('/api/auth/login', { username, password });
    return persistSession(data);
  }, [persistSession]);

  const register = useCallback(async (payload) => {
    const { data } = await api.post('/api/auth/register', payload);
    return persistSession(data);
  }, [persistSession]);

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const isAuthenticated = Boolean(token && user);
  const role = user?.role || null;
  const isAdmin = role === 'ROLE_ADMIN';
  const isFaculty = role === 'ROLE_FACULTY';
  const isStudent = role === 'ROLE_STUDENT';
  const isStaff = isAdmin || isFaculty;

  const value = useMemo(() => ({
    token,
    user,
    role,
    isAuthenticated,
    isAdmin,
    isFaculty,
    isStudent,
    isStaff,
    login,
    register,
    logout,
  }), [token, user, role, isAuthenticated, isAdmin, isFaculty, isStudent, isStaff, login, register, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
