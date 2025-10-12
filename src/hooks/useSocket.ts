'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSocket as useSocketLib, socketManager, SocketEvents } from '../lib/socket';

interface UseSocketReturn {
  socket: typeof socketManager;
  isConnected: boolean;
  socketId: string | undefined;
  connect: () => Promise<void>;
  disconnect: () => void;
  emit: <K extends keyof SocketEvents>(event: K, data: Parameters<SocketEvents[K]>[0]) => void;
  on: <K extends keyof SocketEvents>(event: K, listener: SocketEvents[K]) => void;
  off: <K extends keyof SocketEvents>(event: K, listener: SocketEvents[K]) => void;
}

export function useSocket(token?: string): UseSocketReturn {
  const { socket, connect, disconnect, isConnected, socketId } = useSocketLib(token);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('disconnected');

  // Auto-connect when token is available
  useEffect(() => {
    if (token && !isConnected) {
      setConnectionStatus('connecting');
      connect().then(() => {
        setConnectionStatus('connected');
      }).catch(() => {
        setConnectionStatus('disconnected');
      });
    }
  }, [token, isConnected, connect]);

  // Handle connection status changes
  useEffect(() => {
    if (socket) {
      const handleConnect = () => setConnectionStatus('connected');
      const handleDisconnect = () => setConnectionStatus('disconnected');

      socket.on('connect', handleConnect);
      socket.on('disconnect', handleDisconnect);

      return () => {
        socket.off('connect', handleConnect);
        socket.off('disconnect', handleDisconnect);
      };
    }
  }, [socket]);

  const emit = useCallback(<K extends keyof SocketEvents>(
    event: K,
    data: Parameters<SocketEvents[K]>[0]
  ) => {
    socket?.emit(event, data);
  }, [socket]);

  const on = useCallback(<K extends keyof SocketEvents>(
    event: K,
    listener: SocketEvents[K]
  ) => {
    socket?.on(event, listener);
  }, [socket]);

  const off = useCallback(<K extends keyof SocketEvents>(
    event: K,
    listener: SocketEvents[K]
  ) => {
    socket?.off(event, listener);
  }, [socket]);

  return {
    socket,
    isConnected: isConnected && connectionStatus === 'connected',
    socketId,
    connect,
    disconnect,
    emit,
    on,
    off
  };
}

// Hook for activity-related socket events
export function useActivitySocket() {
  const { emit, on, off } = useSocket();

  const emitActivityCompleted = useCallback((activityId: string, points: number) => {
    emit('activity:completed', { activityId, points });
  }, [emit]);

  const emitActivityShared = useCallback((activityId: string, message: string) => {
    emit('activity:shared', { activityId, message });
  }, [emit]);

  const onActivityCompleted = useCallback((callback: (data: any) => void) => {
    on('activity:completed', callback);
    return () => off('activity:completed', callback);
  }, [on, off]);

  const onStreakUpdated = useCallback((callback: (data: any) => void) => {
    on('streak:updated', callback);
    return () => off('streak:updated', callback);
  }, [on, off]);

  return {
    emitActivityCompleted,
    emitActivityShared,
    onActivityCompleted,
    onStreakUpdated
  };
}

// Hook for pet-related socket events
export function usePetSocket() {
  const { emit, on, off } = useSocket();

  const emitPetFed = useCallback((petId: string, happiness: number) => {
    emit('pet:fed', { petId, happiness });
  }, [emit]);

  const emitPetPlayed = useCallback((petId: string, energy: number) => {
    emit('pet:played', { petId, energy });
  }, [emit]);

  const emitPetEvolved = useCallback((petId: string, newLevel: number) => {
    emit('pet:evolved', { petId, newLevel });
  }, [emit]);

  const onPetFed = useCallback((callback: (data: any) => void) => {
    on('pet:fed', callback);
    return () => off('pet:fed', callback);
  }, [on, off]);

  const onPetEvolved = useCallback((callback: (data: any) => void) => {
    on('pet:evolved', callback);
    return () => off('pet:evolved', callback);
  }, [on, off]);

  return {
    emitPetFed,
    emitPetPlayed,
    emitPetEvolved,
    onPetFed,
    onPetEvolved
  };
}

// Hook for community-related socket events
export function useCommunitySocket() {
  const { emit, on, off } = useSocket();

  const emitFriendRequest = useCallback((toUserId: string, message: string) => {
    emit('friend:request', { toUserId, message });
  }, [emit]);

  const emitSupportMessage = useCallback((toUserId: string, message: string, type: string) => {
    emit('support:message', { toUserId, message, type });
  }, [emit]);

  const onFriendRequest = useCallback((callback: (data: any) => void) => {
    on('friend:request', callback);
    return () => off('friend:request', callback);
  }, [on, off]);

  const onSupportMessage = useCallback((callback: (data: any) => void) => {
    on('support:message', callback);
    return () => off('support:message', callback);
  }, [on, off]);

  return {
    emitFriendRequest,
    emitSupportMessage,
    onFriendRequest,
    onSupportMessage
  };
}

// Hook for badge and achievement events
export function useBadgeSocket() {
  const { emit, on, off } = useSocket();

  const emitBadgeEarned = useCallback((badgeId: string, badgeName: string) => {
    emit('badge:earned', { badgeId, badgeName });
  }, [emit]);

  const onBadgeEarned = useCallback((callback: (data: any) => void) => {
    on('badge:earned', callback);
    return () => off('badge:earned', callback);
  }, [on, off]);

  const onAchievementUnlocked = useCallback((callback: (data: any) => void) => {
    on('achievement:unlocked', callback);
    return () => off('achievement:unlocked', callback);
  }, [on, off]);

  return {
    emitBadgeEarned,
    onBadgeEarned,
    onAchievementUnlocked
  };
}

// Hook for referral events
export function useReferralSocket() {
  const { emit, on, off } = useSocket();

  const emitReferralNew = useCallback((newUserId: string, inviteCode: string) => {
    emit('referral:new', { newUserId, inviteCode });
  }, [emit]);

  const onReferralNew = useCallback((callback: (data: any) => void) => {
    on('referral:new', callback);
    return () => off('referral:new', callback);
  }, [on, off]);

  const onReferralReward = useCallback((callback: (data: any) => void) => {
    on('referral:reward', callback);
    return () => off('referral:reward', callback);
  }, [on, off]);

  return {
    emitReferralNew,
    onReferralNew,
    onReferralReward
  };
}
