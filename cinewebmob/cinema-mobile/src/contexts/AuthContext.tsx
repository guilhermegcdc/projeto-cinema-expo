import React, { createContext, useState, useEffect, ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

interface User {
  id: string;
  nome: string;
  email: string;
}

interface AuthContextData {
  user: User | null;
  isLoading: boolean;
  signIn: (token: string, user: User) => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStorageData();
  }, []);

  async function loadStorageData() {
    try {
      let token = null;
      let userData = null;

      if (Platform.OS === 'web') {
        token = localStorage.getItem('access_token');
        userData = localStorage.getItem('user_data');
      } else {
        token = await SecureStore.getItemAsync('access_token');
        userData = await SecureStore.getItemAsync('user_data');
      }

      if (token && userData) {
        setUser(JSON.parse(userData));
      }
    } catch (e) {
      console.log('Error loading auth state', e);
    } finally {
      setIsLoading(false);
    }
  }

  async function signIn(token: string, user: User) {
    try {
      if (Platform.OS === 'web') {
        localStorage.setItem('access_token', token);
        localStorage.setItem('user_data', JSON.stringify(user));
      } else {
        await SecureStore.setItemAsync('access_token', token);
        await SecureStore.setItemAsync('user_data', JSON.stringify(user));
      }
      setUser(user);
    } catch (e) {
      console.error('Error saving auth data', e);
    }
  }

  async function signOut() {
    try {
      if (Platform.OS === 'web') {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user_data');
      } else {
        await SecureStore.deleteItemAsync('access_token');
        await SecureStore.deleteItemAsync('user_data');
      }
      setUser(null);
    } catch (e) {
      console.error('Error clearing auth data', e);
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
