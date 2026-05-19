// services/aiService.ts

import apiClient from './api';

export async function chatWithAI(message: string, token: string) {
  return apiClient.post('/api/ai/chat', { message }, token);
}
