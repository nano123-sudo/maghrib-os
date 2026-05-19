// services/maalemService.ts

import apiClient from './api';

export async function getMaalems(city?: string, specialty?: string, limit: number = 20) {
  const params = new URLSearchParams();
  if (city) params.append('city', city);
  if (specialty) params.append('specialty', specialty);
  params.append('limit', limit.toString());

  return apiClient.get(`/api/maalem?${params.toString()}`);
}

export async function getMaalemDetail(id: string) {
  return apiClient.get(`/api/maalem/${id}`);
}

export async function bookMaalem(
  maalemId: string,
  scheduledAt: string,
  description: string,
  token: string
) {
  return apiClient.post(
    '/api/maalem/book',
    { maalem_id: maalemId, scheduled_at: scheduledAt, description },
    token
  );
}

export async function updateBooking(
  bookingId: string,
  status: string,
  token: string
) {
  return apiClient.put(
    `/api/maalem/booking/${bookingId}`,
    { status },
    token
  );
}

export async function submitReview(
  bookingId: string,
  maalemId: string,
  rating: number,
  comment: string,
  token: string
) {
  return apiClient.post(
    '/api/maalem/review',
    { booking_id: bookingId, maalem_id: maalemId, rating, comment },
    token
  );
}

export async function getMaalemDashboard(token: string) {
  return apiClient.get('/api/maalem/dashboard', token);
}
