import { io, Socket } from 'socket.io-client';

export interface SocketEvents {
  // User events
  'user:online': (userId: string) => void;
  'user:offline': (userId: string) => void;
  'user:typing': (data: { userId: string; chatId: string }) => void;
  'user:stop_typing': (data: { userId: string; chatId: string }) => void;

  // Activity events
  'activity:completed': (data: { userId: string; activityId: string; points: number }) => void;
  'activity:shared': (data: { userId: string; activityId: string; message: string }) => void;
  'streak:updated': (data: { userId: string; streak: number }) => void;

  // Pet events
  'pet:fed': (data: { userId: string; petId: string; happiness: number }) => void;
  'pet:played': (data: { userId: string; petId: string; energy: number }) => void;
  'pet:evolved': (data: { userId: string; petId: string; newLevel: number }) => void;
  'pet:mood_changed': (data: { userId: string; petId: string; mood: string }) => void;

  // Badge events
  'badge:earned': (data: { userId: string; badgeId: string; badgeName: string }) => void;
  'achievement:unlocked': (data: { userId: string; achievement: string }) => void;

  // Community events
  'friend:request': (data: { fromUserId: string; toUserId: string; message: string }) => void;
  'friend:accepted': (data: { userId: string; friendId: string }) => void;
  'support:message': (data: { fromUserId: string; toUserId: string; message: string; type: string }) => void;
  'group:join': (data: { userId: string; groupId: string }) => void;
  'group:leave': (data: { userId: string; groupId: string }) => void;

  // Notification events
  'notification:new': (data: { userId: string; type: string; title: string; message: string }) => void;
  'notification:read': (data: { userId: string; notificationId: string }) => void;

  // Referral events
  'referral:new': (data: { inviterId: string; newUserId: string; inviteCode: string }) => void;
  'referral:reward': (data: { userId: string; reward: string; milestone: number }) => void;

  // System events
  'system:maintenance': (data: { message: string; duration: number }) => void;
  'system:update': (data: { version: string; features: string[] }) => void;
}

class SocketManager {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;

  connect(token: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.socket?.connected) {
        resolve();
        return;
      }

      this.socket = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000', {
        auth: {
          token
        },
        transports: ['websocket', 'polling'],
        timeout: 10000,
        forceNew: true
      });

      this.socket.on('connect', () => {
        console.log('🔌 Socket connected');
        this.reconnectAttempts = 0;
        resolve();
      });

      this.socket.on('connect_error', (error) => {
        console.error('❌ Socket connection error:', error);
        reject(error);
      });

      this.socket.on('disconnect', (reason) => {
        console.log('🔌 Socket disconnected:', reason);
        this.handleReconnect();
      });

      this.socket.on('error', (error) => {
        console.error('❌ Socket error:', error);
      });
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  private handleReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
      
      console.log(`🔄 Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts}) in ${delay}ms`);
      
      setTimeout(() => {
        this.socket?.connect();
      }, delay);
    } else {
      console.error('❌ Max reconnection attempts reached');
    }
  }

  // Event listeners
  on<K extends keyof SocketEvents>(event: K, listener: SocketEvents[K]): void {
    this.socket?.on(event, listener);
  }

  off<K extends keyof SocketEvents>(event: K, listener: SocketEvents[K]): void {
    this.socket?.off(event, listener);
  }

  // Event emitters
  emit<K extends keyof SocketEvents>(event: K, data: Parameters<SocketEvents[K]>[0]): void {
    this.socket?.emit(event, data);
  }

  // Join rooms
  joinRoom(room: string): void {
    this.socket?.emit('join_room', room);
  }

  leaveRoom(room: string): void {
    this.socket?.emit('leave_room', room);
  }

  // Utility methods
  isConnected(): boolean {
    return this.socket?.connected || false;
  }

  getId(): string | undefined {
    return this.socket?.id;
  }
}

// Singleton instance
export const socketManager = new SocketManager();

// React hook for Socket.io
export function useSocket(token?: string) {
  const connect = async () => {
    if (token) {
      try {
        await socketManager.connect(token);
      } catch (error) {
        console.error('Failed to connect to socket:', error);
      }
    }
  };

  const disconnect = () => {
    socketManager.disconnect();
  };

  return {
    socket: socketManager,
    connect,
    disconnect,
    isConnected: socketManager.isConnected(),
    socketId: socketManager.getId()
  };
}
