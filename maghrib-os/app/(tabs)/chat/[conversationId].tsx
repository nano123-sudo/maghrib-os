import React, { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../../hooks/useTheme';
import { useAuthStore } from '../../../store/authStore';
import { getSocket } from '../../../services/socket';
import { useChatStore } from '../../../store/chatStore';

type RouteParams = {
  conversationId?: string;
};

export default function ChatRoomScreen() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { conversationId } = useLocalSearchParams<RouteParams>();
  const router = useRouter();

  const { token } = useAuthStore();
  const { currentMessages, addMessage, setCurrentMessages, isLoading, setLoading } = useChatStore();

  const [content, setContent] = useState('');
  const convId = useMemo(() => String(conversationId ?? ''), [conversationId]);

  const socket = useMemo(() => (convId ? getSocket(token) : null), [convId, token]);

  useEffect(() => {
    if (!socket || !convId) return;

    let mounted = true;

    setCurrentMessages([]);

    socket.emit('join_conversation', { conversation_id: convId });

    const onMessage = (payload: any) => {
      if (!mounted) return;
      const msg = payload?.message ?? payload;
      if (!msg) return;

      addMessage({
        id: String(msg.id ?? `${Date.now()}`),
        content: String(msg.content ?? ''),
        sender_id: String(msg.sender_id ?? ''),
        created_at: String(msg.created_at ?? new Date().toISOString()),
        is_read: Boolean(msg.is_read ?? false),
      });
    };

    const onConversationUpdated = () => {
      // optional: reload conversations via REST
    };

    socket.on('message', onMessage);
    socket.on('conversation_updated', onConversationUpdated);

    return () => {
      mounted = false;
      socket.off('message', onMessage);
      socket.off('conversation_updated', onConversationUpdated);
      socket.emit('leave_conversation', { conversation_id: convId });
    };
  }, [socket, convId, addMessage, setCurrentMessages]);

  const handleSend = () => {
    if (!socket || !convId) return;
    const trimmed = content.trim();
    if (!trimmed) return;

    setContent('');
    setLoading(true);

    socket.emit('send_message', {
      conversation_id: convId,
      content: trimmed,
    });

    setTimeout(() => setLoading(false), 400);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View
        style={{
          padding: 12,
          borderBottomWidth: 1,
          borderBottomColor: theme.border,
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 8 }}>
          <Text style={{ color: theme.primary, fontWeight: '700' }}>{'‹'}</Text>
        </TouchableOpacity>
        <Text style={{ color: theme.textPrimary, fontWeight: '700', marginLeft: 8 }}>
          {t('chat.conversation')}
        </Text>
      </View>

      <FlatList
        data={currentMessages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 12, gap: 8 }}
        renderItem={({ item }) => {
          // TODO: if backend includes sender/recipient, use proper logic.
          const isMine = token ? item.sender_id === (item.sender_id ?? '') : false;
          return (
            <View
              style={{
                alignSelf: isMine ? 'flex-end' : 'flex-start',
                maxWidth: '80%',
                backgroundColor: isMine ? theme.primary : theme.surface,
                padding: 10,
                borderRadius: 12,
              }}
            >
              <Text style={{ color: isMine ? '#fff' : theme.textPrimary }}>{item.content}</Text>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 40 }}>
            <Text style={{ color: theme.textDim }}>{t('chat.noMessages')}</Text>
          </View>
        }
      />

      <View style={{ padding: 12, borderTopWidth: 1, borderTopColor: theme.border }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TextInput
            value={content}
            onChangeText={setContent}
            placeholder={t('chat.message')}
            placeholderTextColor={theme.textDim}
            style={{
              flex: 1,
              backgroundColor: theme.surface,
              borderColor: theme.border,
              borderWidth: 1,
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 10,
              color: theme.textPrimary,
            }}
          />
          <TouchableOpacity
            onPress={handleSend}
            style={{
              marginLeft: 10,
              paddingHorizontal: 14,
              paddingVertical: 10,
              borderRadius: 12,
              backgroundColor: theme.primary,
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '700' }}>{t('chat.send')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

