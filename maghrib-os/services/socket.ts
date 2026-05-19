import { io, Socket } from 'socket.io-client';
import { API_URL } from '../constants/config';

let socket: Socket | null = null;

export function getSocket(token?: string | null): Socket {
  if (socket) return socket;

  socket = io(API_URL, {
    autoConnect: true,
    transports: ['websocket'],
    auth: token ? { token } : undefined,
  });

  return socket;
}

export function disconnectSocket() {
  if (!socket) return;
  socket.disconnect();
  socket = null;
}

