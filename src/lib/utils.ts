import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ✅ Activity scoring utilities
export function calculateActivityPoints(difficulty: string, timeSpent: number): number {
  const basePoints = {
    easy: 10,
    medium: 25,
    hard: 50,
    expert: 100
  };
  
  const base = basePoints[difficulty as keyof typeof basePoints] || 10;
  const timeMultiplier = Math.min(timeSpent / 30, 2); // Cap at 2x for time
  
  return Math.round(base * timeMultiplier);
}

// ✅ Pet experience utilities
export function calculatePetExperience(activityPoints: number, petLevel: number): number {
  const baseExp = activityPoints;
  const levelMultiplier = 1 + (petLevel * 0.1); // 10% increase per level
  return Math.round(baseExp * levelMultiplier);
}

export function getPetLevelFromExperience(experience: number): number {
  // Exponential growth: level = floor(sqrt(experience / 100))
  return Math.floor(Math.sqrt(experience / 100)) + 1;
}

export function getExperienceForNextLevel(currentLevel: number): number {
  return Math.pow(currentLevel, 2) * 100;
}

// ✅ Badge progress utilities
export function calculateBadgeProgress(requirement: any, currentValue: number): number {
  return Math.min((currentValue / requirement.value) * 100, 100);
}

// ✅ Date utilities
export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  
  return date.toLocaleDateString();
}

export function formatStreakDays(days: number): string {
  if (days === 1) return '1 day';
  if (days < 7) return `${days} days`;
  if (days < 30) return `${Math.floor(days / 7)} week${Math.floor(days / 7) > 1 ? 's' : ''}`;
  return `${Math.floor(days / 30)} month${Math.floor(days / 30) > 1 ? 's' : ''}`;
}

// ✅ Pet mood utilities
export function calculatePetMood(happiness: number, hunger: number, energy: number): string {
  const average = (happiness + (100 - hunger) + energy) / 3;
  
  if (average >= 80) return 'happy';
  if (average >= 60) return 'excited';
  if (average >= 40) return 'calm';
  if (average >= 20) return 'sleepy';
  return 'sad';
}

// ✅ Activity category utilities
export function getCategoryColor(category: string): string {
  const colors = {
    physical: 'bg-red-100 text-red-800 border-red-200',
    mental: 'bg-blue-100 text-blue-800 border-blue-200',
    emotional: 'bg-purple-100 text-purple-800 border-purple-200',
    social: 'bg-green-100 text-green-800 border-green-200',
    spiritual: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    creative: 'bg-pink-100 text-pink-800 border-pink-200',
    environmental: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    professional: 'bg-indigo-100 text-indigo-800 border-indigo-200'
  };
  
  return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
}

export function getCategoryIcon(category: string): string {
  const icons = {
    physical: '💪',
    mental: '🧠',
    emotional: '❤️',
    social: '👥',
    spiritual: '🕯️',
    creative: '🎨',
    environmental: '🌱',
    professional: '💼'
  };
  
  return icons[category as keyof typeof colors] || '⭐';
}

// ✅ Difficulty utilities
export function getDifficultyColor(difficulty: string): string {
  const colors = {
    easy: 'bg-green-100 text-green-800 border-green-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    hard: 'bg-orange-100 text-orange-800 border-orange-200',
    expert: 'bg-red-100 text-red-800 border-red-200'
  };
  
  return colors[difficulty as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
}

// ✅ Pet rarity utilities
export function getRarityColor(rarity: string): string {
  const colors = {
    common: 'bg-gray-100 text-gray-800 border-gray-200',
    uncommon: 'bg-green-100 text-green-800 border-green-200',
    rare: 'bg-blue-100 text-blue-800 border-blue-200',
    epic: 'bg-purple-100 text-purple-800 border-purple-200',
    legendary: 'bg-yellow-100 text-yellow-800 border-yellow-200'
  };
  
  return colors[rarity as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
}

// ✅ Validation utilities
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validateUsername(username: string): boolean {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
}

// ✅ Invite code generation
export function generateInviteCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// ✅ Random utilities
export function generateRandomPetName(): string {
  const prefixes = ['Fluffy', 'Sparkle', 'Cosmic', 'Dreamy', 'Mystic', 'Golden', 'Silver', 'Rainbow'];
  const suffixes = ['paw', 'whiskers', 'tail', 'wing', 'scale', 'fur', 'feather', 'gem'];
  
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
  
  return `${prefix}${suffix}`;
}

export function generateRandomEgg(): string {
  const eggTypes = ['sparkle', 'cosmic', 'mystic', 'golden', 'rainbow', 'crystal', 'magic', 'dream'];
  return eggTypes[Math.floor(Math.random() * eggTypes.length)];
}

// ✅ Storage utilities
export function saveToLocalStorage(key: string, value: any): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

export function loadFromLocalStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return defaultValue;
  }
}

// ✅ String utilities
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// ✅ Cross-platform utilities
export function isWeb(): boolean {
  return typeof window !== 'undefined' && window.document;
}

export function isAndroid(): boolean {
  return typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);
}

export function isIOS(): boolean {
  return typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent);
}

export function isMobile(): boolean {
  return isAndroid() || isIOS();
}

export function getPlatform(): 'web' | 'android' | 'ios' {
  if (isAndroid()) return 'android';
  if (isIOS()) return 'ios';
  return 'web';
}

// ✅ API utilities
export function getApiUrl(): string {
  if (process.env.NODE_ENV === 'development') {
    return 'http://localhost:3000/api';
  }
  return process.env.NEXT_PUBLIC_API_URL || 'https://api.selfcare-creatures.com';
}

// ✅ Error handling
export function handleApiError(error: any): string {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.message) {
    return error.message;
  }
  return 'An unexpected error occurred';
}

// ✅ File upload utilities
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  const maxSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  
  if (file.size > maxSize) {
    return { valid: false, error: 'File size must be less than 5MB' };
  }
  
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Only JPEG, PNG, and WebP images are allowed' };
  }
  
  return { valid: true };
}

// ✅ Referral system utilities
export function generateReferralLink(inviteCode: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://selfcare-creatures.com';
  return `${baseUrl}/invite/${inviteCode}`;
}

export function parseReferralCode(url: string): string | null {
  const match = url.match(/\/invite\/([A-Z0-9]+)/);
  return match ? match[1] : null;
}

// ✅ Social sharing utilities
export function generateShareText(activity: string, petName?: string): string {
  if (petName) {
    return `Just completed "${activity}" with my pet ${petName}! 🎉 Self-care is important and my virtual companion makes it fun! #SelfCare #MentalHealth #PetCompanion`;
  }
  return `Just completed "${activity}" for my self-care routine! 🎉 Taking care of myself one activity at a time! #SelfCare #MentalHealth`;
}

export function generateShareHashtags(category: string): string[] {
  const hashtags = ['#SelfCare', '#MentalHealth', '#SelfCareCreatures'];
  
  const categoryHashtags = {
    physical: ['#Fitness', '#Wellness'],
    mental: ['#Mindfulness', '#Meditation'],
    emotional: ['#EmotionalWellness', '#SelfLove'],
    social: ['#Community', '#Support'],
    spiritual: ['#Spirituality', '#Peace'],
    creative: ['#Creativity', '#Art'],
    environmental: ['#Nature', '#EcoFriendly'],
    professional: ['#Career', '#Productivity']
  };
  
  const categoryTags = categoryHashtags[category as keyof typeof categoryHashtags] || [];
  return [...hashtags, ...categoryTags];
}