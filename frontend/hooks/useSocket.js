import { useEffect, useMemo } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext';

export default function useSocket() {
  const { user } = useAuth();
  const socket = useMemo(() => io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000', { autoConnect: !!user }), [user]);
  useEffect(() => { if (user) socket.emit('auth:join', user._id); return () => socket.close(); }, [socket, user]);
  return socket;
}
