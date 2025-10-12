#!/bin/bash

# TinkerBot Agency Deployment Script
# Deploy SelfCare Creature Tracker to tinkerbotagency.com/app/P1

echo "🚀 Starting TinkerBot Agency Deployment..."

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "❌ .env.local file not found!"
    echo "Creating .env.local with production settings..."
    
    cat > .env.local << EOF
# Production Environment Variables
POSTGRES_URL=postgresql://neondb_owner:npg_lQGeKkD34nHL@ep-cool-pond-afpnwx66-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
JWT_SECRET=92fba8870d294be94055e245d162a46bb30d990ca1c4c45949f5c7771fb3bacd
JWT_REFRESH_SECRET=0ddcacc75c86d399ef4c73d3c7a00914d3e11c971b1f0db75afc4673e79ff59f
NEXT_PUBLIC_APP_URL=https://tinkerbotagency.com/app/P1
NEXT_PUBLIC_API_URL=https://tinkerbotagency.com/app/P1/api
NODE_ENV=production
EOF
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate database schema
echo "🗄️ Generating database schema..."
npm run db:generate

# Run database migrations
echo "🔄 Running database migrations..."
npm run db:migrate

# Seed database with default data
echo "🌱 Seeding database..."
npm run db:seed

# Build the application
echo "🔨 Building application..."
npm run build

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
vercel --prod

echo "✅ Deployment complete!"
echo "🌐 Your app is now live at: https://tinkerbotagency.com/app/P1"
