#!/bin/bash

# Netlify Deployment Script for TinkerBot Agency
# Deploy SelfCare Creature Tracker to tinkerbotagency.com/app/P1

echo "🚀 Starting Netlify Deployment for TinkerBot Agency..."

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

# Install Netlify CLI if not already installed
if ! command -v netlify &> /dev/null; then
    echo "🔧 Installing Netlify CLI..."
    npm install -g netlify-cli
fi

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

# Login to Netlify (if not already logged in)
echo "🔐 Checking Netlify authentication..."
if ! netlify status &> /dev/null; then
    echo "Please login to Netlify:"
    netlify login
fi

# Deploy to Netlify
echo "🚀 Deploying to Netlify..."
npm run netlify:deploy

echo "✅ Deployment complete!"
echo "🌐 Your app is now live at: https://tinkerbotagency.com/app/P1"
echo ""
echo "📋 Next steps:"
echo "1. Set environment variables in Netlify dashboard"
echo "2. Configure custom domain: tinkerbotagency.com"
echo "3. Set up subdirectory routing for /app/P1"
echo "4. Test all features"
