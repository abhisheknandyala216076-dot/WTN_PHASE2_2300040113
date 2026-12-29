import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    if (!username.trim() || !password.trim()) {
      return { ok: false, error: 'Please enter both username and password.' };
    }
    if (password.trim().length < 4) {
      return { ok: false, error: 'Password must be at least 4 characters (demo auth).' };
    }
    setUser({
      username: username.trim(),
      role: 'Student',
      studentId: 'WTN-2025-101',
      loginTime: new Date().toLocaleTimeString(),
    });
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
