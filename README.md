# SelfCare Creature Tracker

A gamified self-care tracking app with virtual pets, community features, and kanban-style activity management.

## 🎯 Core Features

### Self-Care Tracking
- Kanban-style boards (To Do → In Progress → Complete)
- Activity scoring based on complexity
- Progress tracking and analytics
- Reminder system

### Virtual Pet System
- Start with a random egg
- Hatch into CreativeCreatures
- Pet growth through self-care activities
- Unlock new pets with achievements
- Customize pets with earned accessories

### Community Features
- Team up with friends for accountability
- Share achievements and progress
- Discover new self-care activities
- Support and encouragement system

### Gamification
- Badge system with multiple tiers
- Achievement unlocks
- Progress streaks
- Social sharing integration

## 🏗️ Tech Stack

### Frontend
- React 18 + TypeScript
- Tailwind CSS
- Framer Motion (animations)
- React DnD (drag & drop)
- React Router (navigation)
- Zustand (state management)

### Backend
- Node.js + Express
- PostgreSQL (database)
- Redis (caching)
- Socket.io (real-time)
- JWT (authentication)

### Services
- Stripe (payments)
- Cloudinary (images)
- SendGrid (notifications)

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── kanban/            # Kanban board components
│   ├── pets/              # Pet system components
│   ├── community/         # Community features
│   ├── activities/        # Activity management
│   └── shared/            # Shared components
├── pages/
│   ├── dashboard/         # Main dashboard
│   ├── activities/        # Activity management
│   ├── pets/              # Pet management
│   ├── community/         # Community features
│   └── profile/           # User profile
├── hooks/                 # Custom React hooks
├── services/              # API services
├── store/                 # State management
├── types/                 # TypeScript definitions
├── utils/                 # Utility functions
└── constants/             # App constants
```

## 🚀 Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables
4. Run database migrations
5. Start development server: `npm run dev`

## 📊 Database Schema

### Users
- Profile information
- Preferences
- Community settings
- Subscription status

### Activities
- Self-care activity definitions
- User activity instances
- Scoring and completion data

### Pets
- Pet definitions and evolution paths
- User pet instances
- Pet customization data

### Community
- User relationships
- Shared activities
- Support messages

## 🎨 Design System

### Colors
- Primary: Soft blues and greens (calming)
- Secondary: Warm oranges and purples (energizing)
- Accent: Bright yellows (happiness)

### Typography
- Headers: Inter (clean, modern)
- Body: System fonts (readable)

### Components
- Card-based design
- Smooth animations
- Pet-themed icons
- Community-focused layouts
