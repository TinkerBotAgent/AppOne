// ✅ Core User Types
export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
  preferences: UserPreferences;
  communitySettings: CommunitySettings;
  subscription: SubscriptionTier;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  notifications: NotificationSettings;
  privacy: PrivacySettings;
  petSettings: PetSettings;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  community: boolean;
  achievements: boolean;
  reminders: boolean;
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'friends' | 'private';
  activitySharing: boolean;
  petSharing: boolean;
  progressSharing: boolean;
}

export interface PetSettings {
  petName: string;
  autoFeeding: boolean;
  soundEffects: boolean;
  animations: boolean;
}

export interface CommunitySettings {
  allowFriendRequests: boolean;
  showOnlineStatus: boolean;
  allowMessages: boolean;
  joinGroups: boolean;
}

export type SubscriptionTier = 'free' | 'premium' | 'family';

// ✅ Self-Care Activity Types
export interface SelfCareActivity {
  id: string;
  name: string;
  description: string;
  instructions: string;
  variations: string[];
  category: ActivityCategory;
  difficulty: ActivityDifficulty;
  estimatedTime: number; // minutes
  points: number;
  tags: string[];
  isCustom: boolean;
  createdBy?: string; // user ID for custom activities
  createdAt: Date;
  updatedAt: Date;
}

export type ActivityCategory = 
  | 'physical'
  | 'mental'
  | 'emotional'
  | 'social'
  | 'spiritual'
  | 'creative'
  | 'environmental'
  | 'professional';

export type ActivityDifficulty = 'easy' | 'medium' | 'hard' | 'expert';

export interface UserActivity {
  id: string;
  userId: string;
  activityId: string;
  activity: SelfCareActivity;
  status: ActivityStatus;
  scheduledDate?: Date;
  completedDate?: Date;
  notes?: string;
  rating?: number; // 1-5 stars
  pointsEarned: number;
  createdAt: Date;
  updatedAt: Date;
}

export type ActivityStatus = 'todo' | 'in_progress' | 'completed' | 'skipped';

// ✅ Pet System Types
export interface Pet {
  id: string;
  name: string;
  species: string;
  type: PetType;
  level: number;
  experience: number;
  happiness: number;
  hunger: number;
  energy: number;
  appearance: PetAppearance;
  stats: PetStats;
  unlockedAccessories: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PetType {
  id: string;
  name: string;
  description: string;
  baseStats: PetStats;
  evolutionLevels: number[];
  rarity: PetRarity;
  eggImage: string;
  petImage: string;
  sounds: string[];
}

export type PetRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface PetAppearance {
  color: string;
  pattern: string;
  accessories: PetAccessory[];
  mood: PetMood;
}

export interface PetAccessory {
  id: string;
  name: string;
  type: 'hat' | 'clothing' | 'accessory' | 'background';
  image: string;
  unlockRequirement: string;
  rarity: PetRarity;
}

export interface PetStats {
  health: number;
  happiness: number;
  intelligence: number;
  creativity: number;
  social: number;
  strength: number;
}

export type PetMood = 'happy' | 'excited' | 'calm' | 'sleepy' | 'hungry' | 'sad' | 'playful';

export interface PetInteraction {
  id: string;
  petId: string;
  type: InteractionType;
  message: string;
  timestamp: Date;
}

export type InteractionType = 'encouragement' | 'celebration' | 'reminder' | 'growth' | 'evolution';

// ✅ Badge System Types
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: BadgeCategory;
  tier: BadgeTier;
  requirements: BadgeRequirement[];
  rewards: BadgeReward[];
  isSecret: boolean;
  createdAt: Date;
}

export type BadgeCategory = 
  | 'streak'
  | 'activity'
  | 'community'
  | 'pet'
  | 'special'
  | 'milestone';

export type BadgeTier = 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';

export interface BadgeRequirement {
  type: 'activity_count' | 'streak_days' | 'points_earned' | 'pet_level' | 'community_help';
  value: number;
  activityType?: string;
  category?: ActivityCategory;
}

export interface BadgeReward {
  type: 'pet_accessory' | 'points' | 'pet_unlock' | 'title';
  value: string | number;
}

export interface UserBadge {
  id: string;
  userId: string;
  badgeId: string;
  badge: Badge;
  earnedDate: Date;
  progress: number; // 0-100
  isCompleted: boolean;
}

// ✅ Community Types
export interface Friendship {
  id: string;
  userId: string;
  friendId: string;
  status: 'pending' | 'accepted' | 'blocked';
  createdAt: Date;
  updatedAt: Date;
}

export interface CommunityGroup {
  id: string;
  name: string;
  description: string;
  category: ActivityCategory;
  isPrivate: boolean;
  memberCount: number;
  createdAt: Date;
  createdBy: string;
}

export interface GroupMembership {
  id: string;
  groupId: string;
  userId: string;
  role: 'member' | 'moderator' | 'admin';
  joinedAt: Date;
}

export interface SupportMessage {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  type: 'encouragement' | 'celebration' | 'reminder' | 'support';
  isRead: boolean;
  createdAt: Date;
}

// ✅ Kanban Board Types
export interface KanbanBoard {
  id: string;
  userId: string;
  name: string;
  columns: KanbanColumn[];
  createdAt: Date;
  updatedAt: Date;
}

export interface KanbanColumn {
  id: string;
  name: string;
  status: ActivityStatus;
  order: number;
  activities: UserActivity[];
  maxItems?: number;
}

// ✅ Analytics Types
export interface UserAnalytics {
  userId: string;
  totalActivities: number;
  completedActivities: number;
  totalPoints: number;
  currentStreak: number;
  longestStreak: number;
  favoriteCategory: ActivityCategory;
  averageRating: number;
  badgesEarned: number;
  communityHelps: number;
  lastActive: Date;
}

export interface ActivityAnalytics {
  activityId: string;
  completionRate: number;
  averageRating: number;
  averageCompletionTime: number;
  popularityScore: number;
  userFeedback: string[];
}

// ✅ Social Sharing Types
export interface SharePost {
  id: string;
  userId: string;
  type: 'achievement' | 'milestone' | 'pet_evolution' | 'activity_completion';
  content: ShareContent;
  platforms: SocialPlatform[];
  isPublic: boolean;
  createdAt: Date;
}

export interface ShareContent {
  title: string;
  message: string;
  image?: string;
  hashtags: string[];
  petImage?: string;
  activityName?: string;
}

export type SocialPlatform = 'twitter' | 'facebook' | 'instagram' | 'linkedin' | 'tiktok';

// ✅ API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ✅ Form Types
export interface CreateActivityForm {
  name: string;
  description: string;
  instructions: string;
  category: ActivityCategory;
  difficulty: ActivityDifficulty;
  estimatedTime: number;
  tags: string[];
  isPublic: boolean;
}

export interface UpdatePetForm {
  name: string;
  preferences: PetSettings;
}

export interface CommunityInviteForm {
  email: string;
  message: string;
  groupId?: string;
}

// ✅ Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: any;
  isRead: boolean;
  createdAt: Date;
}

export type NotificationType = 
  | 'activity_reminder'
  | 'achievement_unlocked'
  | 'pet_evolution'
  | 'friend_request'
  | 'community_message'
  | 'streak_reminder'
  | 'badge_earned';
