// services/chatService.ts

import apiClient from './api';

export async function getConversations(token: string) {
  return apiClient.get('/api/chat/conversations', token);
}

export async function getMessages(conversationId: string, token: string, limit: number = 50) {
  return apiClient.get(`/api/chat/${conversationId}?limit=${limit}`, token);
}

export async function sendMessage(
  conversationId: string,
  content: string,
  token: string
) {
  return apiClient.post(
    '/api/chat/send',
    { conversation_id: conversationId, content },
    token
  );
}
