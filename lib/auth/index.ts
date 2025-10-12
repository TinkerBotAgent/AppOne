import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { eq } from 'drizzle-orm';
import { db, users, inviteCodes } from '../db';
import { generateInviteCode, validateEmail, validateUsername } from '../../src/lib/utils';

export interface AuthUser {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatar?: string;
  subscriptionTier: string;
  inviteCode: string;
  referralCount: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// ✅ Password hashing
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}

// ✅ JWT token management
export function generateAccessToken(userId: string): string {
  return jwt.sign(
    { userId, type: 'access' },
    process.env.JWT_SECRET!,
    { expiresIn: '15m' }
  );
}

export function generateRefreshToken(userId: string): string {
  return jwt.sign(
    { userId, type: 'refresh' },
    process.env.JWT_REFRESH_SECRET!,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token: string, isRefresh = false): { userId: string } | null {
  try {
    const secret = isRefresh ? process.env.JWT_REFRESH_SECRET! : process.env.JWT_SECRET!;
    const decoded = jwt.verify(token, secret) as any;
    
    if (decoded.type !== (isRefresh ? 'refresh' : 'access')) {
      return null;
    }
    
    return { userId: decoded.userId };
  } catch (error) {
    return null;
  }
}

// ✅ User registration with invite system
export async function registerUser(userData: {
  email: string;
  username: string;
  displayName: string;
  password: string;
  inviteCode?: string;
}): Promise<{ user: AuthUser; tokens: AuthTokens } | { error: string }> {
  try {
    // Validate input
    if (!validateEmail(userData.email)) {
      return { error: 'Invalid email format' };
    }
    
    if (!validateUsername(userData.username)) {
      return { error: 'Username must be 3-20 characters, alphanumeric and underscores only' };
    }
    
    if (userData.password.length < 8) {
      return { error: 'Password must be at least 8 characters' };
    }
    
    // Check if user already exists
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, userData.email))
      .limit(1);
    
    if (existingUser.length > 0) {
      return { error: 'User with this email already exists' };
    }
    
    const existingUsername = await db
      .select()
      .from(users)
      .where(eq(users.username, userData.username))
      .limit(1);
    
    if (existingUsername.length > 0) {
      return { error: 'Username is already taken' };
    }
    
    // Handle invite code validation
    let inviterId: string | undefined;
    if (userData.inviteCode) {
      const inviteCodeRecord = await db
        .select()
        .from(inviteCodes)
        .where(eq(inviteCodes.code, userData.inviteCode))
        .limit(1);
      
      if (inviteCodeRecord.length === 0) {
        return { error: 'Invalid invite code' };
      }
      
      if (inviteCodeRecord[0].isUsed) {
        return { error: 'Invite code has already been used' };
      }
      
      if (inviteCodeRecord[0].expiresAt && new Date() > inviteCodeRecord[0].expiresAt) {
        return { error: 'Invite code has expired' };
      }
      
      inviterId = inviteCodeRecord[0].createdBy;
    }
    
    // Hash password
    const passwordHash = await hashPassword(userData.password);
    
    // Generate unique invite code for new user
    const newInviteCode = await generateUniqueInviteCode();
    
    // Create user
    const [newUser] = await db
      .insert(users)
      .values({
        email: userData.email,
        username: userData.username,
        displayName: userData.displayName,
        passwordHash,
        inviteCode: newInviteCode,
        invitedBy: inviterId,
        preferences: {
          theme: 'auto',
          notifications: {
            email: true,
            push: true,
            community: true,
            achievements: true,
            reminders: true
          },
          privacy: {
            profileVisibility: 'public',
            activitySharing: true,
            petSharing: true,
            progressSharing: true
          },
          petSettings: {
            petName: 'My Pet',
            autoFeeding: true,
            soundEffects: true,
            animations: true
          }
        },
        communitySettings: {
          allowFriendRequests: true,
          showOnlineStatus: true,
          allowMessages: true,
          joinGroups: true
        }
      })
      .returning();
    
    // Mark invite code as used if provided
    if (userData.inviteCode && inviterId) {
      await db
        .update(inviteCodes)
        .set({
          isUsed: true,
          usedBy: newUser.id,
          usedAt: new Date()
        })
        .where(eq(inviteCodes.code, userData.inviteCode));
      
      // Increment referrer's referral count
      await db
        .update(users)
        .set({
          referralCount: sql`referral_count + 1`
        })
        .where(eq(users.id, inviterId));
    }
    
    // Generate tokens
    const accessToken = generateAccessToken(newUser.id);
    const refreshToken = generateRefreshToken(newUser.id);
    
    return {
      user: {
        id: newUser.id,
        email: newUser.email,
        username: newUser.username,
        displayName: newUser.displayName,
        avatar: newUser.avatar,
        subscriptionTier: newUser.subscriptionTier,
        inviteCode: newUser.inviteCode,
        referralCount: newUser.referralCount
      },
      tokens: {
        accessToken,
        refreshToken
      }
    };
  } catch (error) {
    console.error('Registration error:', error);
    return { error: 'Registration failed. Please try again.' };
  }
}

// ✅ User login
export async function loginUser(email: string, password: string): Promise<{ user: AuthUser; tokens: AuthTokens } | { error: string }> {
  try {
    // Find user by email
    const userRecord = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    
    if (userRecord.length === 0) {
      return { error: 'Invalid email or password' };
    }
    
    const user = userRecord[0];
    
    // Verify password
    const isValidPassword = await verifyPassword(password, user.passwordHash);
    if (!isValidPassword) {
      return { error: 'Invalid email or password' };
    }
    
    // Update last active
    await db
      .update(users)
      .set({ updatedAt: new Date() })
      .where(eq(users.id, user.id));
    
    // Generate tokens
    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);
    
    return {
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        displayName: user.displayName,
        avatar: user.avatar,
        subscriptionTier: user.subscriptionTier,
        inviteCode: user.inviteCode,
        referralCount: user.referralCount
      },
      tokens: {
        accessToken,
        refreshToken
      }
    };
  } catch (error) {
    console.error('Login error:', error);
    return { error: 'Login failed. Please try again.' };
  }
}

// ✅ Generate unique invite code
async function generateUniqueInviteCode(): Promise<string> {
  let attempts = 0;
  const maxAttempts = 10;
  
  while (attempts < maxAttempts) {
    const code = generateInviteCode();
    
    const existing = await db
      .select()
      .from(users)
      .where(eq(users.inviteCode, code))
      .limit(1);
    
    if (existing.length === 0) {
      return code;
    }
    
    attempts++;
  }
  
  throw new Error('Failed to generate unique invite code');
}

// ✅ Create invite code
export async function createInviteCode(userId: string, expiresInDays = 30): Promise<{ code: string } | { error: string }> {
  try {
    const code = generateInviteCode();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + expiresInDays);
    
    await db
      .insert(inviteCodes)
      .values({
        code,
        createdBy: userId,
        expiresAt
      });
    
    return { code };
  } catch (error) {
    console.error('Create invite code error:', error);
    return { error: 'Failed to create invite code' };
  }
}

// ✅ Validate invite code
export async function validateInviteCode(code: string): Promise<{ valid: boolean; message?: string }> {
  try {
    const inviteCodeRecord = await db
      .select()
      .from(inviteCodes)
      .where(eq(inviteCodes.code, code))
      .limit(1);
    
    if (inviteCodeRecord.length === 0) {
      return { valid: false, message: 'Invalid invite code' };
    }
    
    if (inviteCodeRecord[0].isUsed) {
      return { valid: false, message: 'Invite code has already been used' };
    }
    
    if (inviteCodeRecord[0].expiresAt && new Date() > inviteCodeRecord[0].expiresAt) {
      return { valid: false, message: 'Invite code has expired' };
    }
    
    return { valid: true };
  } catch (error) {
    console.error('Validate invite code error:', error);
    return { valid: false, message: 'Failed to validate invite code' };
  }
}

// ✅ Get user by ID
export async function getUserById(userId: string): Promise<AuthUser | null> {
  try {
    const userRecord = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    
    if (userRecord.length === 0) {
      return null;
    }
    
    const user = userRecord[0];
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      displayName: user.displayName,
      avatar: user.avatar,
      subscriptionTier: user.subscriptionTier,
      inviteCode: user.inviteCode,
      referralCount: user.referralCount
    };
  } catch (error) {
    console.error('Get user by ID error:', error);
    return null;
  }
}

// ✅ Refresh tokens
export async function refreshTokens(refreshToken: string): Promise<{ tokens: AuthTokens } | { error: string }> {
  try {
    const decoded = verifyToken(refreshToken, true);
    if (!decoded) {
      return { error: 'Invalid refresh token' };
    }
    
    // Verify user still exists
    const user = await getUserById(decoded.userId);
    if (!user) {
      return { error: 'User not found' };
    }
    
    // Generate new tokens
    const accessToken = generateAccessToken(user.id);
    const newRefreshToken = generateRefreshToken(user.id);
    
    return {
      tokens: {
        accessToken,
        refreshToken: newRefreshToken
      }
    };
  } catch (error) {
    console.error('Refresh tokens error:', error);
    return { error: 'Failed to refresh tokens' };
  }
}

// ✅ Check referral rewards eligibility
export async function checkReferralRewards(userId: string): Promise<{
  eligible: boolean;
  referralCount: number;
  rewards: any[];
}> {
  try {
    const user = await db
      .select({ referralCount: users.referralCount })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    
    if (user.length === 0) {
      return { eligible: false, referralCount: 0, rewards: [] };
    }
    
    const referralCount = user[0].referralCount;
    const eligible = referralCount >= 10;
    
    // Define rewards based on referral count
    const rewards = [];
    if (referralCount >= 5) {
      rewards.push({ type: 'badge', value: 'referral_helper', name: 'Referral Helper' });
    }
    if (referralCount >= 10) {
      rewards.push(
        { type: 'pet_accessory', value: 'golden_crown', name: 'Golden Crown' },
        { type: 'badge', value: 'referral_champion', name: 'Referral Champion' },
        { type: 'title', value: 'Support Team Member', name: 'Support Team Member' }
      );
    }
    
    return { eligible, referralCount, rewards };
  } catch (error) {
    console.error('Check referral rewards error:', error);
    return { eligible: false, referralCount: 0, rewards: [] };
  }
}
