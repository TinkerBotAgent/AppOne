# 🚀 Neon Database Setup

## Your Neon Connection String:
```
postgresql://neondb_owner:npg_lQGeKkD34nHL@ep-cool-pond-afpnwx66-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

## Environment Variables (.env.local):
```env
# Database (Your Neon PostgreSQL)
POSTGRES_URL=postgresql://neondb_owner:npg_lQGeKkD34nHL@ep-cool-pond-afpnwx66-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require

# Authentication (Generate secure secrets)
JWT_SECRET=your-32-character-secret-here
JWT_REFRESH_SECRET=your-32-character-refresh-secret-here

# App Configuration
NEXT_PUBLIC_APP_NAME=SelfCare Creature Tracker
NEXT_PUBLIC_APP_URL=https://tinkerbotagency.com/app/P1
NEXT_PUBLIC_API_URL=https://tinkerbotagency.com/app/P1/api

# Development
NODE_ENV=development
NEXT_TELEMETRY_DISABLED=1
```

## Generate Secure JWT Secrets:
```bash
node -e "console.log('JWT_SECRET=' + require('crypto').randomBytes(32).toString('hex'))"
node -e "console.log('JWT_REFRESH_SECRET=' + require('crypto').randomBytes(32).toString('hex'))"
```
