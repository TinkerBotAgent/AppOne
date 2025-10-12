import { db, selfCareActivities, petTypes, badges } from './index';

// ✅ Seed data for self-care activities
const defaultActivities = [
  // Physical Activities
  {
    name: 'Morning Stretch',
    description: 'Start your day with gentle stretching to wake up your body',
    instructions: 'Stand up straight, reach your arms overhead, and gently stretch from side to side. Hold each stretch for 15-30 seconds.',
    variations: ['Add deep breathing', 'Try yoga poses', 'Include neck rolls'],
    category: 'physical',
    difficulty: 'easy',
    estimatedTime: 10,
    points: 10,
    tags: ['morning', 'stretching', 'energy'],
    isCustom: false,
    isPublic: true
  },
  {
    name: '10-Minute Walk',
    description: 'Take a brisk walk to get your blood flowing and clear your mind',
    instructions: 'Walk at a pace where you can still hold a conversation. Focus on your surroundings and breathing.',
    variations: ['Walk in nature', 'Listen to music', 'Practice mindfulness'],
    category: 'physical',
    difficulty: 'easy',
    estimatedTime: 10,
    points: 10,
    tags: ['walking', 'cardio', 'outdoor'],
    isCustom: false,
    isPublic: true
  },
  {
    name: 'Strength Training',
    description: 'Build physical strength and confidence through resistance exercises',
    instructions: 'Choose 3-5 exercises targeting major muscle groups. Perform 2-3 sets of 8-12 repetitions each.',
    variations: ['Bodyweight exercises', 'Use resistance bands', 'Try yoga flows'],
    category: 'physical',
    difficulty: 'medium',
    estimatedTime: 30,
    points: 25,
    tags: ['strength', 'muscle', 'fitness'],
    isCustom: false,
    isPublic: true
  },

  // Mental Activities
  {
    name: 'Mindfulness Meditation',
    description: 'Practice present-moment awareness to reduce stress and improve focus',
    instructions: 'Sit comfortably, close your eyes, and focus on your breath. When thoughts arise, gently return attention to breathing.',
    variations: ['Body scan meditation', 'Loving-kindness meditation', 'Walking meditation'],
    category: 'mental',
    difficulty: 'medium',
    estimatedTime: 15,
    points: 25,
    tags: ['meditation', 'mindfulness', 'calm'],
    isCustom: false,
    isPublic: true
  },
  {
    name: 'Journaling',
    description: 'Express your thoughts and feelings through written reflection',
    instructions: 'Write freely for 10-15 minutes about your day, thoughts, or feelings. Don\'t worry about grammar or structure.',
    variations: ['Gratitude journaling', 'Dream journaling', 'Creative writing'],
    category: 'mental',
    difficulty: 'easy',
    estimatedTime: 15,
    points: 15,
    tags: ['writing', 'reflection', 'creativity'],
    isCustom: false,
    isPublic: true
  },
  {
    name: 'Learn Something New',
    description: 'Challenge your mind by acquiring new knowledge or skills',
    instructions: 'Spend time learning about a topic that interests you. This could be reading, watching educational videos, or taking an online course.',
    variations: ['Read a book', 'Watch documentaries', 'Take online courses'],
    category: 'mental',
    difficulty: 'medium',
    estimatedTime: 30,
    points: 25,
    tags: ['learning', 'education', 'growth'],
    isCustom: false,
    isPublic: true
  },

  // Emotional Activities
  {
    name: 'Gratitude Practice',
    description: 'Cultivate positive emotions by focusing on what you\'re grateful for',
    instructions: 'Write down 3-5 things you\'re grateful for today. Be specific and reflect on why you appreciate them.',
    variations: ['Gratitude letter', 'Gratitude jar', 'Gratitude walk'],
    category: 'emotional',
    difficulty: 'easy',
    estimatedTime: 10,
    points: 15,
    tags: ['gratitude', 'positivity', 'reflection'],
    isCustom: false,
    isPublic: true
  },
  {
    name: 'Emotional Check-in',
    description: 'Take time to identify and process your current emotions',
    instructions: 'Ask yourself: "How am I feeling right now?" Name the emotion and explore what might be causing it.',
    variations: ['Emotion wheel', 'Mood tracking', 'Emotional journaling'],
    category: 'emotional',
    difficulty: 'easy',
    estimatedTime: 10,
    points: 10,
    tags: ['emotions', 'self-awareness', 'reflection'],
    isCustom: false,
    isPublic: true
  },

  // Social Activities
  {
    name: 'Connect with a Friend',
    description: 'Reach out to someone important to you and strengthen your relationship',
    instructions: 'Send a meaningful message, make a phone call, or plan to meet up with a friend or family member.',
    variations: ['Video call', 'Send a letter', 'Plan an activity together'],
    category: 'social',
    difficulty: 'easy',
    estimatedTime: 20,
    points: 20,
    tags: ['social', 'connection', 'relationships'],
    isCustom: false,
    isPublic: true
  },
  {
    name: 'Acts of Kindness',
    description: 'Spread positivity by performing kind acts for others',
    instructions: 'Do something nice for someone else without expecting anything in return. This could be helping a neighbor or complimenting a stranger.',
    variations: ['Volunteer', 'Donate to charity', 'Help a colleague'],
    category: 'social',
    difficulty: 'medium',
    estimatedTime: 30,
    points: 30,
    tags: ['kindness', 'giving', 'community'],
    isCustom: false,
    isPublic: true
  }
];

// ✅ Seed data for pet types
const defaultPetTypes = [
  {
    name: 'Sparkle Dragon',
    species: 'dragon',
    description: 'A mystical dragon that sparkles with starlight and brings cosmic wisdom to your self-care journey.',
    baseStats: {
      health: 100,
      happiness: 80,
      intelligence: 90,
      creativity: 85,
      social: 70,
      strength: 95
    },
    evolutionLevels: [5, 10, 20, 35],
    rarity: 'legendary',
    eggImage: '/images/pets/eggs/sparkle-dragon-egg.png',
    petImage: '/images/pets/sparkle-dragon.png',
    sounds: ['roar', 'chime', 'whisper'],
    isUnlocked: true,
    unlockRequirement: 'Complete 50 self-care activities'
  },
  {
    name: 'Dreamy Unicorn',
    species: 'unicorn',
    description: 'A gentle unicorn that helps you find peace and tranquility through magical dreams.',
    baseStats: {
      health: 90,
      happiness: 95,
      intelligence: 80,
      creativity: 100,
      social: 85,
      strength: 75
    },
    evolutionLevels: [3, 8, 15, 25],
    rarity: 'epic',
    eggImage: '/images/pets/eggs/dreamy-unicorn-egg.png',
    petImage: '/images/pets/dreamy-unicorn.png',
    sounds: ['neigh', 'bell', 'laugh'],
    isUnlocked: true,
    unlockRequirement: 'Complete 25 self-care activities'
  },
  {
    name: 'Cosmic Phoenix',
    species: 'phoenix',
    description: 'A fiery phoenix that represents rebirth and transformation through self-care.',
    baseStats: {
      health: 95,
      happiness: 85,
      intelligence: 95,
      creativity: 90,
      social: 80,
      strength: 90
    },
    evolutionLevels: [7, 14, 28, 45],
    rarity: 'legendary',
    eggImage: '/images/pets/eggs/cosmic-phoenix-egg.png',
    petImage: '/images/pets/cosmic-phoenix.png',
    sounds: ['cry', 'flame', 'song'],
    isUnlocked: false,
    unlockRequirement: 'Achieve 100-day streak'
  },
  {
    name: 'Mystic Cat',
    species: 'cat',
    description: 'A wise cat with mystical powers that guides you through emotional self-care.',
    baseStats: {
      health: 85,
      happiness: 90,
      intelligence: 85,
      creativity: 80,
      social: 75,
      strength: 70
    },
    evolutionLevels: [2, 5, 10, 18],
    rarity: 'common',
    eggImage: '/images/pets/eggs/mystic-cat-egg.png',
    petImage: '/images/pets/mystic-cat.png',
    sounds: ['purr', 'meow', 'chirp'],
    isUnlocked: true,
    unlockRequirement: 'Complete 5 self-care activities'
  },
  {
    name: 'Rainbow Butterfly',
    species: 'butterfly',
    description: 'A colorful butterfly that brings joy and lightness to your daily routine.',
    baseStats: {
      health: 70,
      happiness: 100,
      intelligence: 75,
      creativity: 95,
      social: 90,
      strength: 60
    },
    evolutionLevels: [1, 3, 6, 12],
    rarity: 'uncommon',
    eggImage: '/images/pets/eggs/rainbow-butterfly-egg.png',
    petImage: '/images/pets/rainbow-butterfly.png',
    sounds: ['flutter', 'whisper', 'giggle'],
    isUnlocked: true,
    unlockRequirement: 'Complete 10 self-care activities'
  }
];

// ✅ Seed data for badges
const defaultBadges = [
  // Streak Badges
  {
    name: 'First Steps',
    description: 'Complete your first self-care activity',
    icon: '🌟',
    category: 'streak',
    tier: 'bronze',
    requirements: [
      { type: 'activity_count', value: 1 }
    ],
    rewards: [
      { type: 'pet_accessory', value: 'starter_hat' }
    ],
    isSecret: false,
    isReferralReward: false
  },
  {
    name: 'Week Warrior',
    description: 'Complete 7 days of self-care activities',
    icon: '🔥',
    category: 'streak',
    tier: 'silver',
    requirements: [
      { type: 'streak_days', value: 7 }
    ],
    rewards: [
      { type: 'pet_accessory', value: 'warrior_cape' }
    ],
    isSecret: false,
    isReferralReward: false
  },
  {
    name: 'Monthly Master',
    description: 'Complete 30 days of self-care activities',
    icon: '👑',
    category: 'streak',
    tier: 'gold',
    requirements: [
      { type: 'streak_days', value: 30 }
    ],
    rewards: [
      { type: 'pet_accessory', value: 'royal_crown' }
    ],
    isSecret: false,
    isReferralReward: false
  },

  // Activity Badges
  {
    name: 'Physical Power',
    description: 'Complete 10 physical self-care activities',
    icon: '💪',
    category: 'activity',
    tier: 'silver',
    requirements: [
      { type: 'activity_count', value: 10, category: 'physical' }
    ],
    rewards: [
      { type: 'pet_accessory', value: 'strength_bracelet' }
    ],
    isSecret: false,
    isReferralReward: false
  },
  {
    name: 'Mental Mastery',
    description: 'Complete 10 mental self-care activities',
    icon: '🧠',
    category: 'activity',
    tier: 'silver',
    requirements: [
      { type: 'activity_count', value: 10, category: 'mental' }
    ],
    rewards: [
      { type: 'pet_accessory', value: 'wisdom_glasses' }
    ],
    isSecret: false,
    isReferralReward: false
  },

  // Community Badges
  {
    name: 'Helper',
    description: 'Help 5 friends with their self-care journey',
    icon: '🤝',
    category: 'community',
    tier: 'bronze',
    requirements: [
      { type: 'community_help', value: 5 }
    ],
    rewards: [
      { type: 'pet_accessory', value: 'helper_badge' }
    ],
    isSecret: false,
    isReferralReward: false
  },
  {
    name: 'Support Team Member',
    description: 'Invite 10 friends to join the app',
    icon: '🎖️',
    category: 'community',
    tier: 'platinum',
    requirements: [
      { type: 'referral_count', value: 10 }
    ],
    rewards: [
      { type: 'title', value: 'Support Team Member' },
      { type: 'pet_accessory', value: 'team_jacket' }
    ],
    isSecret: false,
    isReferralReward: true
  },

  // Pet Badges
  {
    name: 'Pet Parent',
    description: 'Hatch your first pet',
    icon: '🐾',
    category: 'pet',
    tier: 'bronze',
    requirements: [
      { type: 'pet_count', value: 1 }
    ],
    rewards: [
      { type: 'pet_accessory', value: 'parent_badge' }
    ],
    isSecret: false,
    isReferralReward: false
  },
  {
    name: 'Pet Trainer',
    description: 'Level up a pet to level 10',
    icon: '🏆',
    category: 'pet',
    tier: 'gold',
    requirements: [
      { type: 'pet_level', value: 10 }
    ],
    rewards: [
      { type: 'pet_accessory', value: 'trainer_certificate' }
    ],
    isSecret: false,
    isReferralReward: false
  }
];

// ✅ Seed function
export async function seedDatabase() {
  console.log('🌱 Starting database seeding...');
  
  try {
    // Seed self-care activities
    console.log('📝 Seeding self-care activities...');
    for (const activity of defaultActivities) {
      await db.insert(selfCareActivities).values(activity).onConflictDoNothing();
    }
    
    // Seed pet types
    console.log('🐾 Seeding pet types...');
    for (const petType of defaultPetTypes) {
      await db.insert(petTypes).values(petType).onConflictDoNothing();
    }
    
    // Seed badges
    console.log('🏆 Seeding badges...');
    for (const badge of defaultBadges) {
      await db.insert(badges).values(badge).onConflictDoNothing();
    }
    
    console.log('✅ Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Database seeding failed:', error);
    throw error;
  }
}

// ✅ Run seeding if called directly
if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
