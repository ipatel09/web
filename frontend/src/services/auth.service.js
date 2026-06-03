import api from './api';

const TOKEN_KEY = 'token';
const ADMIN_KEY = 'admin';

/**
 * Login with username and password.
 * Returns { admin, token } from the backend response.
 */
export const login = async (username, password) => {
  const { data } = await api.post('/auth/login', { username, password });
  return { admin: data.admin, token: data.token };
};

/**
 * Logout — clear stored auth data.
 */
export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ADMIN_KEY);
};

/**
 * Get the stored JWT token.
 */
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

/**
 * Check if a user is currently authenticated.
 */
export const isAuthenticated = () => {
  return !!localStorage.getItem(TOKEN_KEY);
};

/**
 * Get the stored admin data.
 */
export const getStoredAdmin = () => {
  const stored = localStorage.getItem(ADMIN_KEY);
  return stored ? JSON.parse(stored) : null;
};

/**
 * Store auth data after successful login.
 */
export const storeAuth = (admin, token) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
};
