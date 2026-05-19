import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function OTPScreen() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const router = useRouter();
  const { phone } = useLocalSearchParams();
  const [otp, setOtp] = useState('');

  const handleVerifyOTP = () => {
    if (!otp) {
      alert('Please enter OTP');
      return;
    }
    // TODO: Call API to verify OTP
    router.replace('/(tabs)');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Text style={[styles.title, { color: theme.textPrimary }]}>
        {t('auth.enterOTP')}
      </Text>
      <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
        {phone}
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
