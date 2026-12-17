import { createContext, useContext, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const saveSession = (newToken, userData) => {
    setToken(newToken);
    localStorage.setItem('token', newToken);
    if (userData) {
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
    }
  };

  const login = async (credentials) => {
    const { data } = await api.post('/auth/signin', credentials);
    saveSession(data.token, data.user);
    return data;
  };

  const register = async (formData) => {
    const { data } = await api.post('/auth/signup', formData);
    saveSession(data.token, data.user);
    return data;
  };

  const forgotPassword = async (email) => {
    const { data } = await api.post('/auth/forgotPasswords', { email });
    return data;
  };

  const verifyResetCode = async (resetCode) => {
    const { data } = await api.post('/auth/verifyResetCode', { resetCode });
    return data;
  };

  const resetPassword = async (email, newPassword) => {
    const { data } = await api.put('/auth/resetPassword', { email, newPassword });
    if (data.token) {
      saveSession(data.token, user);
    }
    return data;
  };

  const changePassword = async (passwords) => {
    const { data } = await api.put('/users/changeMyPassword', passwords);
    if (data.token) {
      saveSession(data.token, user);
    }
    return data;
  };

  const logout = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: Boolean(token),
        login,
        register,
        forgotPassword,
        verifyResetCode,
        resetPassword,
        changePassword,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
