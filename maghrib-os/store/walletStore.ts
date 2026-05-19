// store/walletStore.ts

import { create } from 'zustand';

interface WalletStore {
  balance: number;
  currency: string;
  transactions: any[];
  setBalance: (balance: number) => void;
  setCurrency: (currency: string) => void;
  setTransactions: (transactions: any[]) => void;
  updateBalance: (amount: number) => void;
}

export const useWalletStore = create<WalletStore>((set) => ({
  balance: 0,
  currency: 'MAD',
  transactions: [],
  setBalance: (balance) => set({ balance }),
  setCurrency: (currency) => set({ currency }),
  setTransactions: (transactions) => set({ transactions }),
  updateBalance: (amount) =>
    set((state) => ({ balance: state.balance + amount })),
}));
