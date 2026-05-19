// screens/Auth/OTPScreen.tsx

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';
import { verifyOTP } from '../../services/supabase';
import { supabase } from '../../services/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../constants/config';

export function OTPScreen({ route, navigation }: any) {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const [otp, setOtp] = useState('');
  const { phone } = route.params;

  const handleVerifyOTP = async () => {
    if (!otp) {
      alert('Please enter OTP');
      return;
    }

    try {
      const { data, error } = await verifyOTP(phone, otp);
      if (error) throw error;

      // Supabase session should now be active
      const { data: userData } = await supabase.auth.getUser();
      if (userData?.user) {
        const session = await supabase.auth.getSession();
        const accessToken = session.data.session?.access_token ?? null;

        if (accessToken) {
          await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, accessToken);
        }

        await AsyncStorage.setItem(
          STORAGE_KEYS.USER_DATA,
          JSON.stringify({
            id: userData.user.id,
            email: userData.user.email,
            phone: userData.user.phone,
            full_name: (userData.user as any).user_metadata?.full_name,
          })
        );
      }

      navigation.replace('/(tabs)');
    } catch (e: any) {
      alert(e?.message || 'OTP verification failed');
    }
  };


  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Text style={[styles.title, { color: theme.textPrimary }]}>
        {t('auth.enterOTP')}
      </Text>
      <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
        {t('common.loading')} {phone}
      </Text>

      <TextInput
        style={[styles.input, { borderColor: theme.border, color: theme.textPrimary }]}
        placeholder={t('auth.otp')}
        placeholderTextColor={theme.textDim}
        value={otp}
        onChangeText={setOtp}
        keyboardType="number-pad"
      />

      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.primary }]}
        onPress={handleVerifyOTP}
      >
        <Text style={styles.buttonText}>{t('auth.verifyOTP')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
