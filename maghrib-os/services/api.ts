// services/api.ts

import { API_URL } from '../constants/config';

const apiClient = {
  async request(
    endpoint: string,
    options: RequestInit & { token?: string } = {}
  ) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (options.token) {
      headers.Authorization = `Bearer ${options.token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }

    return response.json();
  },

  get(endpoint: string, token?: string) {
    return this.request(endpoint, { method: 'GET', token });
  },

  post(endpoint: string, body: any, token?: string) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
      token,
    });
  },

  put(endpoint: string, body: any, token?: string) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
      token,
    });
  },
};

export default apiClient;
