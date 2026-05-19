// screens/Home/HomeScreen.tsx

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';

export function HomeScreen({ navigation }: any) {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const features = [
    { id: 'wallet', name: t('wallet.wallet'), icon: '💰' },
    { id: 'maalem', name: t('maalem.maalem'), icon: '🛠️' },
    { id: 'transport', name: t('transport.transport'), icon: '🚗' },
    { id: 'chat', name: t('chat.chat'), icon: '💬' },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          {t('common.welcome')}
        </Text>
      </View>

      <View style={styles.featuresGrid}>
        {features.map((feature) => (
          <TouchableOpacity
            key={feature.id}
            style={[styles.featureCard, { backgroundColor: theme.surface }]}
            onPress={() => navigation.navigate(feature.id)}
          >
            <Text style={styles.featureIcon}>{feature.icon}</Text>
            <Text style={[styles.featureName, { color: theme.textPrimary }]}>
              {feature.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
  },
  featureCard: {
    width: '48%',
    margin: '1%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  featureName: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
