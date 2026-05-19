// screens/Chat/ChatListScreen.tsx

import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';
import { useChatStore } from '../../store/chatStore';

export function ChatListScreen({ navigation }: any) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { conversations } = useChatStore();

  const handleSelectConversation = (conversationId: string) => {
    navigation.navigate('ChatRoomScreen', { conversationId });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <FlatList
        data={conversations}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.conversationItem, { backgroundColor: theme.surface }]}
            onPress={() => handleSelectConversation(item.id)}
          >
            <View>
              <Text style={[styles.userName, { color: theme.textPrimary }]}>
                Conversation
              </Text>
              <Text
                style={[styles.lastMessage, { color: theme.textSecondary }]}
                numberOfLines={1}
              >
                {item.last_message || t('chat.noMessages')}
              </Text>
            </View>
            <Text style={[styles.timestamp, { color: theme.textDim }]}>
              {new Date(item.last_message_at).toLocaleDateString()}
            </Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={[styles.empty, { backgroundColor: theme.surface }]}>
            <Text style={[styles.emptyText, { color: theme.textDim }]}>
              {t('chat.noMessages')}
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
  conversationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  lastMessage: {
    fontSize: 14,
  },
  timestamp: {
    fontSize: 12,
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
