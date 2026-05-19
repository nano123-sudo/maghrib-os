// screens/Auth/PhoneScreen.tsx

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';
import { signInWithOTP } from '../../services/supabase';

export function PhoneScreen({ navigation }: any) {

  const { t } = useTranslation();
  const { theme } = useTheme();
  const [phone, setPhone] = useState('');

  const handleSendOTP = async () => {
    if (!phone) {
      alert('Please enter a phone number');
      return;
    }

    try {
      const { error } = await signInWithOTP(phone);
      if (error) throw error;

      navigation.navigate('OTPScreen', { phone });
    } catch (e: any) {
      alert(e?.message || 'Failed to send OTP');
    }
  };


  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Text style={[styles.title, { color: theme.textPrimary }]}>
        {t('auth.enterPhone')}
      </Text>
      
      <TextInput
        style={[styles.input, { borderColor: theme.border, color: theme.textPrimary }]}
        placeholder={t('auth.phone')}
        placeholderTextColor={theme.textDim}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.primary }]}
        onPress={handleSendOTP}
      >
        <Text style={styles.buttonText}>{t('auth.sendOTP')}</Text>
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
