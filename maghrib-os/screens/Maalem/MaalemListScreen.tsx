// screens/Maalem/MaalemListScreen.tsx

import React, { useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';
import { useMaalemStore } from '../../store/maalemStore';

export function MaalemListScreen({ navigation }: any) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { maalems } = useMaalemStore();
  const [city, setCity] = React.useState('');
  const [specialty, setSpecialty] = React.useState('');

  const handleSelectMaalem = (maalem: any) => {
    navigation.navigate('MaalemProfileScreen', { maalemId: maalem.id });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Search/Filter */}
      <View style={[styles.filterContainer, { borderColor: theme.border }]}>
        <TextInput
          style={[styles.filterInput, { color: theme.textPrimary, borderColor: theme.border }]}
          placeholder={t('maalem.specialty')}
          placeholderTextColor={theme.textDim}
          value={specialty}
          onChangeText={setSpecialty}
        />
      </View>

      {/* Maalems List */}
      <FlatList
        data={maalems}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.maalemCard, { backgroundColor: theme.surface }]}
            onPress={() => handleSelectMaalem(item)}
          >
            <Text style={[styles.name, { color: theme.textPrimary }]}>
              {item.full_name || 'Maalem'}
            </Text>
            <Text style={[styles.specialty, { color: theme.textSecondary }]}>
              {item.specialty}
            </Text>
            <View style={styles.ratingRow}>
              <Text style={[styles.rating, { color: theme.warning }]}>
                ⭐ {item.rating || 0}
              </Text>
              <Text style={[styles.rate, { color: theme.primary }]}>
                {item.hourly_rate} MAD/h
              </Text>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={[styles.empty, { backgroundColor: theme.surface }]}>
            <Text style={[styles.emptyText, { color: theme.textDim }]}>
              {t('common.loading')}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  filterContainer: {
    padding: 16,
    borderBottomWidth: 1,
  },
  filterInput: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
  },
  maalemCard: {
    margin: 8,
    padding: 16,
    borderRadius: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  specialty: {
    fontSize: 14,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rating: {
    fontSize: 14,
  },
  rate: {
    fontSize: 14,
    fontWeight: '600',
  },
  empty: {
    margin: 20,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
  },
});
