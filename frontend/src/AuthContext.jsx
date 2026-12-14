import { createContext, useContext, useEffect, useState } from 'react';
import { api, setUnauthorizedHandler } from './api';

const AuthContext = createContext(null);

// Keeps the logged-in user (and token) for the whole app, also after a page reload
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') ?? 'null'));

  const login = async (email, password) => {
    const { token, user } = await api.login(email, password);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    return user;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  useEffect(() => setUnauthorizedHandler(logout), []);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);

// Each role has its own dashboard
export const homeRoute = (user) => (user?.role === 'Admin' ? '/admin' : '/student');
