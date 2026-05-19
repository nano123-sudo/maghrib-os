// store/maalemStore.ts

import { create } from 'zustand';

interface Maalem {
  id: string;
  user_id: string;
  specialty: string;
  bio: string;
  hourly_rate: number;
  city: string;
  rating: number;
  total_reviews: number;
  is_available: boolean;
}

interface Booking {
  id: string;
  client_id: string;
  maalem_id: string;
  scheduled_at: string;
  status: string;
  total_price: number;
  payment_status: string;
}

interface MaalemStore {
  maalems: Maalem[];
  bookings: Booking[];
  selectedMaalem: Maalem | null;
  isLoading: boolean;
  setMaalems: (maalems: Maalem[]) => void;
  setBookings: (bookings: Booking[]) => void;
  setSelectedMaalem: (maalem: Maalem | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useMaalemStore = create<MaalemStore>((set) => ({
  maalems: [],
  bookings: [],
  selectedMaalem: null,
  isLoading: false,
  setMaalems: (maalems) => set({ maalems }),
  setBookings: (bookings) => set({ bookings }),
  setSelectedMaalem: (selectedMaalem) => set({ selectedMaalem }),
  setLoading: (isLoading) => set({ isLoading }),
}));
