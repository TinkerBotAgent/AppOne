import { NextRequest } from 'next/server';
import { Server as SocketIOServer } from 'socket.io';
import { Server as NetServer } from 'http';
import { Socket as NetSocket } from 'net';
import { verifyToken } from '../../../../lib/auth';
import { db, notifications, users } from '../../../../lib/db';
import { eq } from 'drizzle-orm';

interface SocketServer extends NetServer {
  io?: SocketIOServer | undefined;
}

interface SocketWithIO extends NetSocket {
  server: SocketServer;
}

interface NextApiResponseWithSocket extends Response {
  socket: SocketWithIO;
}

export default function SocketHandler(req: NextRequest, res: NextApiResponseWithSocket) {
  if (res.socket.server.io) {
    console.log('🔌 Socket is already running');
    return res.end();
  }

  console.log('🔌 Socket is initializing');
  
  const io = new SocketIOServer(res.socket.server, {
    path: '/api/socket',
    addTrailingSlash: false,
    cors: {
      origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  res.socket.server.io = io;

  // Authentication middleware
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        return next(new Error('Authentication error: No token provided'));
      }

      const decoded = verifyToken(token);
      if (!decoded) {
        return next(new Error('Authentication error: Invalid token'));
      }

      // Verify user exists
      const user = await db
        .select({ id: users.id, username: users.username })
        .from(users)
        .where(eq(users.id, decoded.userId))
        .limit(1);

      if (user.length === 0) {
        return next(new Error('Authentication error: User not found'));
      }

      socket.data.user = user[0];
      next();
    } catch (error) {
      next(new Error('Authentication error: Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    const user = socket.data.user;
    console.log(`👤 User ${user.username} connected with socket ${socket.id}`);

    // Join user to their personal room
    socket.join(`user:${user.id}`);

    // Emit user online status
    socket.broadcast.emit('user:online', user.id);

    // Handle room joins
    socket.on('join_room', (room: string) => {
      socket.join(room);
      console.log(`🏠 User ${user.username} joined room: ${room}`);
    });

    socket.on('leave_room', (room: string) => {
      socket.leave(room);
      console.log(`🏠 User ${user.username} left room: ${room}`);
    });

    // Activity events
    socket.on('activity:completed', async (data) => {
      console.log(`✅ Activity completed by ${user.username}:`, data);
      
      // Broadcast to user's friends
      socket.to(`user:${user.id}`).emit('activity:completed', {
        userId: user.id,
        username: user.username,
        ...data
      });

      // Create notification for achievements
      if (data.points >= 50) {
        socket.emit('badge:earned', {
          userId: user.id,
          badgeId: 'high_scorer',
          badgeName: 'High Scorer'
        });
      }
    });

    // Pet events
    socket.on('pet:fed', (data) => {
      console.log(`🍎 Pet fed by ${user.username}:`, data);
      
      socket.to(`user:${user.id}`).emit('pet:fed', {
        userId: user.id,
        username: user.username,
        ...data
      });
    });

    socket.on('pet:evolved', (data) => {
      console.log(`🌟 Pet evolved for ${user.username}:`, data);
      
      // Broadcast to all users (public achievement)
      io.emit('pet:evolved', {
        userId: user.id,
        username: user.username,
        ...data
      });
    });

    // Badge events
    socket.on('badge:earned', (data) => {
      console.log(`🏆 Badge earned by ${user.username}:`, data);
      
      // Create notification
      socket.emit('notification:new', {
        userId: user.id,
        type: 'achievement',
        title: 'New Badge Earned!',
        message: `Congratulations! You earned the "${data.badgeName}" badge!`
      });

      // Broadcast to friends
      socket.to(`user:${user.id}`).emit('badge:earned', {
        userId: user.id,
        username: user.username,
        ...data
      });
    });

    // Community events
    socket.on('friend:request', async (data) => {
      console.log(`🤝 Friend request from ${user.username}:`, data);
      
      // Send to target user
      io.to(`user:${data.toUserId}`).emit('friend:request', {
        fromUserId: user.id,
        fromUsername: user.username,
        toUserId: data.toUserId,
        message: data.message
      });

      // Create notification
      await db.insert(notifications).values({
        userId: data.toUserId,
        type: 'friend_request',
        title: 'New Friend Request',
        message: `${user.username} sent you a friend request`
      });
    });

    socket.on('support:message', (data) => {
      console.log(`💬 Support message from ${user.username}:`, data);
      
      // Send to target user
      io.to(`user:${data.toUserId}`).emit('support:message', {
        fromUserId: user.id,
        fromUsername: user.username,
        toUserId: data.toUserId,
        message: data.message,
        type: data.type
      });
    });

    // Referral events
    socket.on('referral:new', (data) => {
      console.log(`🎁 New referral by ${user.username}:`, data);
      
      // Notify referrer
      socket.emit('referral:new', {
        inviterId: user.id,
        newUserId: data.newUserId,
        inviteCode: data.inviteCode
      });

      // Check for referral milestones
      socket.emit('referral:check_rewards', { userId: user.id });
    });

    // Typing indicators
    socket.on('user:typing', (data) => {
      socket.to(`chat:${data.chatId}`).emit('user:typing', {
        userId: user.id,
        username: user.username,
        chatId: data.chatId
      });
    });

    socket.on('user:stop_typing', (data) => {
      socket.to(`chat:${data.chatId}`).emit('user:stop_typing', {
        userId: user.id,
        username: user.username,
        chatId: data.chatId
      });
    });

    // Handle disconnection
    socket.on('disconnect', (reason) => {
      console.log(`👤 User ${user.username} disconnected: ${reason}`);
      
      // Emit user offline status
      socket.broadcast.emit('user:offline', user.id);
    });

    // Error handling
    socket.on('error', (error) => {
      console.error(`❌ Socket error for user ${user.username}:`, error);
    });
  });

  console.log('🔌 Socket is ready');
  return res.end();
}
