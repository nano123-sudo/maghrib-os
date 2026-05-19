// store/authStore.ts

import { create } from 'zustand';
import { supabase } from '../services/supabase';

interface User {
  id: string;
  email?: string;
  phone?: string;
  full_name?: string;
  role?: string;
  language?: string;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  logout: () => {
    supabase.auth.signOut();
    set({ user: null, token: null });
  },
}));
