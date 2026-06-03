import { createContext, useState, useEffect, useCallback } from 'react';
import {
  login as loginService,
  logout as logoutService,
  getStoredAdmin,
  storeAuth,
} from '../services/auth.service';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore auth state from localStorage on mount
  useEffect(() => {
    const storedAdmin = getStoredAdmin();
    if (storedAdmin) {
      setAdmin(storedAdmin);
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (username, password) => {
    const { admin: adminData, token } = await loginService(username, password);
    storeAuth(adminData, token);
    setAdmin(adminData);
    return { admin: adminData, token };
  }, []);

  const logout = useCallback(() => {
    logoutService();
    setAdmin(null);
  }, []);

  const isAuthenticated = !!admin;

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}
