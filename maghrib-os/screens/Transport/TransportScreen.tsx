// screens/Transport/TransportScreen.tsx

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';

export function TransportScreen({ navigation }: any) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [from, setFrom] = React.useState('');
  const [to, setTo] = React.useState('');

  const handleRequestRide = (type: string) => {
    if (!from || !to) {
      alert('Please enter pickup and dropoff locations');
      return;
    }
    // TODO: Request ride
    navigation.navigate('RideStatus', { type, from, to });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Text style={[styles.title, { color: theme.textPrimary }]}>
        {t('transport.requestRide')}
      </Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, { color: theme.textPrimary, borderColor: theme.border }]}
          placeholder={t('transport.from')}
          placeholderTextColor={theme.textDim}
          value={from}
          onChangeText={setFrom}
        />
        <TextInput
          style={[styles.input, { color: theme.textPrimary, borderColor: theme.border }]}
          placeholder={t('transport.to')}
          placeholderTextColor={theme.textDim}
          value={to}
          onChangeText={setTo}
        />
      </View>

      <View style={styles.rideTypeContainer}>
        <TouchableOpacity
          style={[styles.rideTypeButton, { backgroundColor: theme.transport }]}
          onPress={() => handleRequestRide('taxi')}
        >
          <Text style={styles.rideTypeText}>🚕 {t('transport.taxi')}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.rideTypeButton, { backgroundColor: theme.info }]}
          onPress={() => handleRequestRide('covoiturage')}
        >
          <Text style={styles.rideTypeText}>👥 {t('transport.covoiturage')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  rideTypeContainer: {
    gap: 12,
  },
  rideTypeButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  rideTypeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
