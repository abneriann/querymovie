import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginUser, registerUser } from '../services/database';

const SESSION_KEY = 'qm_session';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);       // usuário logado ou null
  const [loading, setLoading] = useState(true); // carregando sessão salva

  // Ao abrir o app, verifica se tinha uma sessão salva
  useEffect(() => {
    AsyncStorage.getItem(SESSION_KEY)
      .then((raw) => {
        if (raw) setUser(JSON.parse(raw));
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(username, password) {
    const result = await loginUser(username, password);
    if (result.success) {
      await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(result.user));
      setUser(result.user);
    }
    return result; // { success, error? }
  }

  async function register(username, password) {
    const result = await registerUser(username, password);
    if (result.success) {
      await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(result.user));
      setUser(result.user);
    }
    return result; // { success, error? }
  }

  async function logout() {
    await AsyncStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}