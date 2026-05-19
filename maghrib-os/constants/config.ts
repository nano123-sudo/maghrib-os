// constants/config.ts

export const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4000';
export const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@maghrib_os:auth_token',
  USER_DATA: '@maghrib_os:user_data',
  LANGUAGE: '@maghrib_os:language',
  THEME: '@maghrib_os:theme',
};

export const COMMISSION_RATES = {
  TRANSFER: 0.015, // 1.5%
  MAALEM: 0.12, // 12%
  TRANSPORT: 0.2, // 20%
};
