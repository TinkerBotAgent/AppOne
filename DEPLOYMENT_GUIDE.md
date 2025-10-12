# 🚀 SelfCare Creature Tracker - Deployment Guide

## Database Deployment Options

### Option 1: Vercel PostgreSQL (Recommended for MVP)
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Login to Vercel
vercel login

# 3. Create PostgreSQL database
vercel postgres create selfcare-creatures

# 4. Get connection string and add to .env.local
POSTGRES_URL="postgres://username:password@host:port/database"
```

### Option 2: Supabase (Free tier available)
```bash
# 1. Go to https://supabase.com
# 2. Create new project
# 3. Get connection string from Settings > Database
# 4. Add to .env.local
POSTGRES_URL="postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres"
```

### Option 3: Neon (Serverless PostgreSQL)
```bash
# 1. Go to https://neon.tech
# 2. Create new project
# 3. Get connection string from dashboard
# 4. Add to .env.local
POSTGRES_URL="postgresql://username:password@host/database"
```

## Environment Setup

### 1. Copy Environment File
```bash
cp env.example .env.local
```

### 2. Configure Environment Variables
```env
# Database
POSTGRES_URL=your-postgres-connection-string

# Authentication
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars

# App URLs
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_API_URL=https://your-domain.com/api
```

### 3. Generate Secure JWT Secrets
```bash
# Generate random secrets (32+ characters)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Database Migration & Seeding

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Database Schema
```bash
npm run db:generate
```

### 3. Run Migrations
```bash
npm run db:migrate
```

### 4. Seed Default Data
```bash
npm run db:seed
```

### 5. Verify Setup
```bash
npm run db:studio
```

## Deployment Platforms

### Vercel (Recommended)
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Set environment variables in Vercel dashboard
# 4. Redeploy to apply changes
vercel --prod
```

### Netlify
```bash
# 1. Install Netlify CLI
npm i -g netlify-cli

# 2. Login
netlify login

# 3. Deploy
netlify deploy --prod --dir=.next
```

### Railway
```bash
# 1. Install Railway CLI
npm install -g @railway/cli

# 2. Login
railway login

# 3. Deploy
railway up
```

## Production Checklist

### ✅ Environment Variables
- [ ] `POSTGRES_URL` - Database connection
- [ ] `JWT_SECRET` - Authentication secret
- [ ] `JWT_REFRESH_SECRET` - Refresh token secret
- [ ] `NEXT_PUBLIC_APP_URL` - Public app URL
- [ ] `NEXT_PUBLIC_API_URL` - API base URL

### ✅ Database
- [ ] Migrations run successfully
- [ ] Default data seeded
- [ ] Connection tested
- [ ] Backup strategy in place

### ✅ Security
- [ ] JWT secrets are secure (32+ chars)
- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] CORS configured properly

### ✅ Performance
- [ ] Image optimization enabled
- [ ] Compression enabled
- [ ] Caching configured
- [ ] CDN setup (if applicable)

## Troubleshooting

### Database Connection Issues
```bash
# Test database connection
npm run db:studio

# Check environment variables
echo $POSTGRES_URL
```

### Migration Issues
```bash
# Reset database (WARNING: Deletes all data)
npm run db:reset

# Re-run migrations
npm run db:migrate

# Re-seed data
npm run db:seed
```

### Build Issues
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Type check
npm run type-check
```

## Monitoring & Maintenance

### Health Checks
- Visit `/api/health` to check system status
- Monitor database connections
- Check error logs regularly

### Database Maintenance
- Regular backups
- Monitor query performance
- Update indexes as needed
- Clean up old data periodically

### Security Updates
- Keep dependencies updated
- Monitor for security vulnerabilities
- Rotate JWT secrets periodically
- Review access logs

## Support

For deployment issues:
1. Check the troubleshooting section
2. Review error logs
3. Verify environment variables
4. Test database connection
5. Check platform-specific documentation
