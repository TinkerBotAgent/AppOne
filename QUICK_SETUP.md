# 🚀 Quick Setup Guide - No VPN Required!

## Step 1: Choose Your Database (Pick One)

### Option A: Vercel PostgreSQL (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Login (opens browser)
vercel login

# Create database
vercel postgres create selfcare-creatures

# Copy the connection string to .env.local
```

### Option B: Supabase (Free Tier)
1. Go to [supabase.com](https://supabase.com)
2. Sign up and create new project
3. Go to Settings > Database
4. Copy connection string to .env.local

### Option C: Neon (Serverless)
1. Go to [neon.tech](https://neon.tech)
2. Sign up and create project
3. Copy connection string to .env.local

## Step 2: Set Up Environment Variables

Create `.env.local` file:
```env
# Database
POSTGRES_URL=your-connection-string-here

# JWT Secrets (generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
JWT_SECRET=your-32-character-secret-here
JWT_REFRESH_SECRET=your-32-character-refresh-secret-here

# App URLs
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## Step 3: Initialize Database

```bash
# Install dependencies
npm install

# Generate database schema
npm run db:generate

# Run migrations
npm run db:migrate

# Seed with default data
npm run db:seed
```

## Step 4: Test Locally

```bash
# Start development server
npm run dev

# Visit http://localhost:3000
# Check health: http://localhost:3000/api/health
```

## Step 5: Deploy (Choose One)

### Vercel (Easiest)
```bash
# Deploy
vercel

# Set environment variables in Vercel dashboard
# Redeploy
vercel --prod
```

### Netlify
```bash
# Install CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=.next
```

## That's It! No VPN Needed! 🎉

The app will work globally without any VPN. All services (Vercel, Supabase, Neon) are accessible worldwide.
