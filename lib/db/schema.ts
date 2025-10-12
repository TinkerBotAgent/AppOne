import { pgTable, serial, text, timestamp, varchar, integer, boolean, json, uuid, decimal, date } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// ✅ Users Table
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  username: varchar('username', { length: 50 }).notNull().unique(),
  displayName: varchar('display_name', { length: 100 }).notNull(),
  avatar: text('avatar'),
  passwordHash: text('password_hash').notNull(),
  isEmailVerified: boolean('is_email_verified').default(false),
  emailVerificationToken: text('email_verification_token'),
  resetPasswordToken: text('reset_password_token'),
  resetPasswordExpires: timestamp('reset_password_expires'),
  
  // Invite system
  inviteCode: varchar('invite_code', { length: 10 }).unique(),
  invitedBy: uuid('invited_by').references(() => users.id),
  referralCount: integer('referral_count').default(0),
  isReferralRewardClaimed: boolean('is_referral_reward_claimed').default(false),
  
  // Subscription
  subscriptionTier: varchar('subscription_tier', { length: 20 }).default('free'),
  subscriptionExpires: timestamp('subscription_expires'),
  
  // Preferences
  preferences: json('preferences').$type<{
    theme: 'light' | 'dark' | 'auto';
    notifications: {
      email: boolean;
      push: boolean;
      community: boolean;
      achievements: boolean;
      reminders: boolean;
    };
    privacy: {
      profileVisibility: 'public' | 'friends' | 'private';
      activitySharing: boolean;
      petSharing: boolean;
      progressSharing: boolean;
    };
    petSettings: {
      petName: string;
      autoFeeding: boolean;
      soundEffects: boolean;
      animations: boolean;
    };
  }>(),
  
  // Community settings
  communitySettings: json('community_settings').$type<{
    allowFriendRequests: boolean;
    showOnlineStatus: boolean;
    allowMessages: boolean;
    joinGroups: boolean;
  }>(),
  
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ✅ Self-Care Activities Table
export const selfCareActivities = pgTable('self_care_activities', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description').notNull(),
  instructions: text('instructions').notNull(),
  variations: json('variations').$type<string[]>(),
  category: varchar('category', { length: 20 }).notNull(), // physical, mental, emotional, etc.
  difficulty: varchar('difficulty', { length: 10 }).notNull(), // easy, medium, hard, expert
  estimatedTime: integer('estimated_time').notNull(), // minutes
  points: integer('points').notNull(),
  tags: json('tags').$type<string[]>(),
  isCustom: boolean('is_custom').default(false),
  createdBy: uuid('created_by').references(() => users.id),
  isPublic: boolean('is_public').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ✅ User Activities Table
export const userActivities = pgTable('user_activities', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  activityId: uuid('activity_id').notNull().references(() => selfCareActivities.id),
  status: varchar('status', { length: 20 }).notNull(), // todo, in_progress, completed, skipped
  scheduledDate: date('scheduled_date'),
  completedDate: timestamp('completed_date'),
  notes: text('notes'),
  rating: integer('rating'), // 1-5 stars
  pointsEarned: integer('points_earned').default(0),
  timeSpent: integer('time_spent'), // minutes
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ✅ Pet Types Table
export const petTypes = pgTable('pet_types', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 50 }).notNull(),
  species: varchar('species', { length: 50 }).notNull(),
  description: text('description').notNull(),
  baseStats: json('base_stats').$type<{
    health: number;
    happiness: number;
    intelligence: number;
    creativity: number;
    social: number;
    strength: number;
  }>(),
  evolutionLevels: json('evolution_levels').$type<number[]>(),
  rarity: varchar('rarity', { length: 20 }).notNull(), // common, uncommon, rare, epic, legendary
  eggImage: text('egg_image').notNull(),
  petImage: text('pet_image').notNull(),
  sounds: json('sounds').$type<string[]>(),
  isUnlocked: boolean('is_unlocked').default(true),
  unlockRequirement: text('unlock_requirement'),
  createdAt: timestamp('created_at').defaultNow(),
});

// ✅ User Pets Table
export const userPets = pgTable('user_pets', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  petTypeId: uuid('pet_type_id').notNull().references(() => petTypes.id),
  name: varchar('name', { length: 50 }).notNull(),
  level: integer('level').default(1),
  experience: integer('experience').default(0),
  happiness: integer('happiness').default(100),
  hunger: integer('hunger').default(50),
  energy: integer('energy').default(100),
  
  // Appearance customization
  appearance: json('appearance').$type<{
    color: string;
    pattern: string;
    accessories: string[];
    mood: string;
  }>(),
  
  // Stats
  stats: json('stats').$type<{
    health: number;
    happiness: number;
    intelligence: number;
    creativity: number;
    social: number;
    strength: number;
  }>(),
  
  unlockedAccessories: json('unlocked_accessories').$type<string[]>(),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ✅ Pet Accessories Table
export const petAccessories = pgTable('pet_accessories', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 50 }).notNull(),
  type: varchar('type', { length: 20 }).notNull(), // hat, clothing, accessory, background
  image: text('image').notNull(),
  unlockRequirement: text('unlock_requirement'),
  rarity: varchar('rarity', { length: 20 }).notNull(),
  price: integer('price').default(0), // points cost
  isUnlocked: boolean('is_unlocked').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// ✅ Badges Table
export const badges = pgTable('badges', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description').notNull(),
  icon: text('icon').notNull(),
  category: varchar('category', { length: 20 }).notNull(), // streak, activity, community, pet, special, milestone
  tier: varchar('tier', { length: 20 }).notNull(), // bronze, silver, gold, platinum, diamond
  requirements: json('requirements').$type<{
    type: string;
    value: number;
    activityType?: string;
    category?: string;
  }[]>(),
  rewards: json('rewards').$type<{
    type: string;
    value: string | number;
  }[]>(),
  isSecret: boolean('is_secret').default(false),
  isReferralReward: boolean('is_referral_reward').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// ✅ User Badges Table
export const userBadges = pgTable('user_badges', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  badgeId: uuid('badge_id').notNull().references(() => badges.id),
  earnedDate: timestamp('earned_date').defaultNow(),
  progress: integer('progress').default(0), // 0-100
  isCompleted: boolean('is_completed').default(false),
});

// ✅ Friendships Table
export const friendships = pgTable('friendships', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  friendId: uuid('friend_id').notNull().references(() => users.id),
  status: varchar('status', { length: 20 }).notNull(), // pending, accepted, blocked
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ✅ Community Groups Table
export const communityGroups = pgTable('community_groups', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description').notNull(),
  category: varchar('category', { length: 20 }).notNull(),
  isPrivate: boolean('is_private').default(false),
  memberCount: integer('member_count').default(0),
  createdBy: uuid('created_by').notNull().references(() => users.id),
  createdAt: timestamp('created_at').defaultNow(),
});

// ✅ Group Memberships Table
export const groupMemberships = pgTable('group_memberships', {
  id: uuid('id').primaryKey().defaultRandom(),
  groupId: uuid('group_id').notNull().references(() => communityGroups.id),
  userId: uuid('user_id').notNull().references(() => users.id),
  role: varchar('role', { length: 20 }).default('member'), // member, moderator, admin
  joinedAt: timestamp('joined_at').defaultNow(),
});

// ✅ Support Messages Table
export const supportMessages = pgTable('support_messages', {
  id: uuid('id').primaryKey().defaultRandom(),
  senderId: uuid('sender_id').notNull().references(() => users.id),
  receiverId: uuid('receiver_id').notNull().references(() => users.id),
  message: text('message').notNull(),
  type: varchar('type', { length: 20 }).notNull(), // encouragement, celebration, reminder, support
  isRead: boolean('is_read').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// ✅ Invite Codes Table
export const inviteCodes = pgTable('invite_codes', {
  id: uuid('id').primaryKey().defaultRandom(),
  code: varchar('code', { length: 10 }).notNull().unique(),
  createdBy: uuid('created_by').notNull().references(() => users.id),
  usedBy: uuid('used_by').references(() => users.id),
  isUsed: boolean('is_used').default(false),
  usedAt: timestamp('used_at'),
  expiresAt: timestamp('expires_at'),
  rewardClaimed: boolean('reward_claimed').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// ✅ Referral Rewards Table
export const referralRewards = pgTable('referral_rewards', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  inviteCodeId: uuid('invite_code_id').notNull().references(() => inviteCodes.id),
  rewardType: varchar('reward_type', { length: 20 }).notNull(), // pet_accessory, badge, points, title
  rewardValue: text('reward_value').notNull(),
  isClaimed: boolean('is_claimed').default(false),
  claimedAt: timestamp('claimed_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

// ✅ Pet Interactions Table
export const petInteractions = pgTable('pet_interactions', {
  id: uuid('id').primaryKey().defaultRandom(),
  petId: uuid('pet_id').notNull().references(() => userPets.id),
  type: varchar('type', { length: 20 }).notNull(), // encouragement, celebration, reminder, growth, evolution
  message: text('message').notNull(),
  timestamp: timestamp('timestamp').defaultNow(),
});

// ✅ User Analytics Table
export const userAnalytics = pgTable('user_analytics', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  totalActivities: integer('total_activities').default(0),
  completedActivities: integer('completed_activities').default(0),
  totalPoints: integer('total_points').default(0),
  currentStreak: integer('current_streak').default(0),
  longestStreak: integer('longest_streak').default(0),
  favoriteCategory: varchar('favorite_category', { length: 20 }),
  averageRating: decimal('average_rating', { precision: 3, scale: 2 }).default('0.00'),
  badgesEarned: integer('badges_earned').default(0),
  communityHelps: integer('community_helps').default(0),
  lastActive: timestamp('last_active').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ✅ Notifications Table
export const notifications = pgTable('notifications', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  type: varchar('type', { length: 30 }).notNull(),
  title: varchar('title', { length: 200 }).notNull(),
  message: text('message').notNull(),
  data: json('data'),
  isRead: boolean('is_read').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// ✅ Share Posts Table
export const sharePosts = pgTable('share_posts', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  type: varchar('type', { length: 30 }).notNull(), // achievement, milestone, pet_evolution, activity_completion
  content: json('content').$type<{
    title: string;
    message: string;
    image?: string;
    hashtags: string[];
    petImage?: string;
    activityName?: string;
  }>(),
  platforms: json('platforms').$type<string[]>(),
  isPublic: boolean('is_public').default(true),
  createdAt: timestamp('created_at').defaultNow(),
});

// ✅ Relations
export const usersRelations = relations(users, ({ many, one }) => ({
  activities: many(userActivities),
  pets: many(userPets),
  badges: many(userBadges),
  friendships: many(friendships),
  groupMemberships: many(groupMemberships),
  supportMessages: many(supportMessages),
  inviteCodes: many(inviteCodes),
  referralRewards: many(referralRewards),
  analytics: one(userAnalytics),
  notifications: many(notifications),
  sharePosts: many(sharePosts),
  invitedBy: one(users, {
    fields: [users.invitedBy],
    references: [users.id],
  }),
}));

export const userActivitiesRelations = relations(userActivities, ({ one }) => ({
  user: one(users, {
    fields: [userActivities.userId],
    references: [users.id],
  }),
  activity: one(selfCareActivities, {
    fields: [userActivities.activityId],
    references: [selfCareActivities.id],
  }),
}));

export const userPetsRelations = relations(userPets, ({ one, many }) => ({
  user: one(users, {
    fields: [userPets.userId],
    references: [users.id],
  }),
  petType: one(petTypes, {
    fields: [userPets.petTypeId],
    references: [petTypes.id],
  }),
  interactions: many(petInteractions),
}));

export const badgesRelations = relations(badges, ({ many }) => ({
  userBadges: many(userBadges),
}));

export const userBadgesRelations = relations(userBadges, ({ one }) => ({
  user: one(users, {
    fields: [userBadges.userId],
    references: [users.id],
  }),
  badge: one(badges, {
    fields: [userBadges.badgeId],
    references: [badges.id],
  }),
}));

export const friendshipsRelations = relations(friendships, ({ one }) => ({
  user: one(users, {
    fields: [friendships.userId],
    references: [users.id],
  }),
  friend: one(users, {
    fields: [friendships.friendId],
    references: [users.id],
  }),
}));

export const inviteCodesRelations = relations(inviteCodes, ({ one, many }) => ({
  createdBy: one(users, {
    fields: [inviteCodes.createdBy],
    references: [users.id],
  }),
  usedBy: one(users, {
    fields: [inviteCodes.usedBy],
    references: [users.id],
  }),
  referralRewards: many(referralRewards),
}));

export const referralRewardsRelations = relations(referralRewards, ({ one }) => ({
  user: one(users, {
    fields: [referralRewards.userId],
    references: [users.id],
  }),
  inviteCode: one(inviteCodes, {
    fields: [referralRewards.inviteCodeId],
    references: [inviteCodes.id],
  }),
}));

export const petInteractionsRelations = relations(petInteractions, ({ one }) => ({
  pet: one(userPets, {
    fields: [petInteractions.petId],
    references: [userPets.id],
  }),
}));

export const userAnalyticsRelations = relations(userAnalytics, ({ one }) => ({
  user: one(users, {
    fields: [userAnalytics.userId],
    references: [users.id],
  }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.userId],
    references: [users.id],
  }),
}));

export const sharePostsRelations = relations(sharePosts, ({ one }) => ({
  user: one(users, {
    fields: [sharePosts.userId],
    references: [users.id],
  }),
}));
