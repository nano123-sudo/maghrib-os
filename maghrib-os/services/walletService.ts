// services/walletService.ts

import apiClient from './api';

export async function getBalance(token: string) {
  return apiClient.get('/api/wallet/balance', token);
}

export async function transferMoney(
  toUserId: string,
  amount: number,
  token: string
) {
  return apiClient.post(
    '/api/wallet/transfer',
    { to_user_id: toUserId, amount },
    token
  );
}

export async function rechargeWallet(amount: number, method: string, token: string) {
  return apiClient.post(
    '/api/wallet/recharge',
    { amount, method },
    token
  );
}

export async function getTransactionHistory(token: string, limit: number = 50) {
  return apiClient.get(`/api/wallet/history?limit=${limit}`, token);
}
