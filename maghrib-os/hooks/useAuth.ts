// hooks/useAuth.ts

import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { getUser } from '../services/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/config';

export function useAuth() {
  const auth = useAuthStore();

  useEffect(() => {
    const initAuth = async () => {
      try {
        // Check for stored token
        const token = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
        const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);

        if (token && userData) {
          auth.setToken(token);
          auth.setUser(JSON.parse(userData));
        }

        // Also check with Supabase
        const { data } = await getUser();
        if (data.user) {
          auth.setUser({
            id: data.user.id,
            email: data.user.email,
            phone: data.user.phone,
          });
        }
      } catch (error) {
        console.error('Auth init error:', error);
      }
    };

    initAuth();
  }, []);

  return auth;
}
