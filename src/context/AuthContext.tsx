// src/context/AuthContext.tsx

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types/user';
import { authApi } from '../api/authApi';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  updateUserData: (newName: string) => void; // <-- FITUR BARU
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userJson = await AsyncStorage.getItem('user');
        if (userJson) setUser(JSON.parse(userJson));
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    loadUser();
  }, []);

  const saveUser = async (userData: User | null) => {
    try {
      if (userData) await AsyncStorage.setItem('user', JSON.stringify(userData));
      else await AsyncStorage.removeItem('user');
    } catch (e) {
      console.error(e);
    }
  };

  const login = async (email: string, pass: string) => {
    const u = await authApi.login(email, pass);
    setUser(u); await saveUser(u);
  };

  const register = async (name: string, email: string, pass: string) => {
    const u = await authApi.register(name, email, pass);
    setUser(u); await saveUser(u);
  };

  const loginWithGoogle = async () => {
    // Simulasi
    const u = { id: 'g-1', name: 'Google User', email: 'google@mail.com', token: 'xyz' };
    setUser(u); await saveUser(u);
  };

  const logout = async () => {
    setUser(null); await saveUser(null);
  };

  // --- FITUR BARU: Update Nama ---
  const updateUserData = async (newName: string) => {
    if (user) {
      const updatedUser = { ...user, name: newName };
      setUser(updatedUser);
      await saveUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, loginWithGoogle, logout, updateUserData }}>
      {children}
    </AuthContext.Provider>
  );
}