# 🚀 Netlify Deployment Guide for TinkerBot Agency

## Deploy to: `https://tinkerbotagency.com/app/P1`

### **Step 1: Install Netlify CLI**
```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Or install locally
npm install --save-dev netlify-cli
```

### **Step 2: Login to Netlify**
```bash
# Login to your Netlify account
netlify login
```

### **Step 3: Create Environment File**
Create `.env.local` in the project root:
```env
# Database (Your Neon PostgreSQL)
POSTGRES_URL=postgresql://neondb_owner:npg_lQGeKkD34nHL@ep-cool-pond-afpnwx66-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require

# Authentication (Generated secure secrets)
JWT_SECRET=92fba8870d294be94055e245d162a46bb30d990ca1c4c45949f5c7771fb3bacd
JWT_REFRESH_SECRET=0ddcacc75c86d399ef4c73d3c7a00914d3e11c971b1f0db75afc4673e79ff59f

# App Configuration (TinkerBot Agency Integration)
NEXT_PUBLIC_APP_URL=https://tinkerbotagency.com/app/P1
NEXT_PUBLIC_API_URL=https://tinkerbotagency.com/app/P1/api

# Production
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
```

### **Step 4: Set Up Database**
```bash
# Install dependencies
npm install

# Generate database schema
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed database with default data
npm run db:seed
```

### **Step 5: Deploy to Netlify**

#### **Option A: Deploy via CLI**
```bash
# Build and deploy
npm run netlify:deploy
```

#### **Option B: Deploy via Netlify Dashboard**
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your repository
4. Set build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Base directory**: (leave empty)

### **Step 6: Configure Environment Variables in Netlify**

In your Netlify dashboard, go to **Site settings** → **Environment variables** and add:

```env
POSTGRES_URL=postgresql://neondb_owner:npg_lQGeKkD34nHL@ep-cool-pond-afpnwx66-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
JWT_SECRET=92fba8870d294be94055e245d162a46bb30d990ca1c4c45949f5c7771fb3bacd
JWT_REFRESH_SECRET=0ddcacc75c86d399ef4c73d3c7a00914d3e11c971b1f0db75afc4673e79ff59f
NEXT_PUBLIC_APP_URL=https://tinkerbotagency.com/app/P1
NEXT_PUBLIC_API_URL=https://tinkerbotagency.com/app/P1/api
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
```

### **Step 7: Configure Custom Domain**

1. In Netlify dashboard, go to **Domain settings**
2. Add custom domain: `tinkerbotagency.com`
3. Configure DNS settings:
   ```
   Type: CNAME
   Name: www
   Value: your-site-name.netlify.app
   
   Type: A
   Name: @
   Value: 75.2.60.5
   ```

### **Step 8: Configure Subdirectory Routing**

Since you're deploying to `/app/P1`, you'll need to configure your main TinkerBot Agency site to handle the subdirectory routing.

#### **Option A: Netlify Redirects (Recommended)**
Add to your main TinkerBot Agency site's `_redirects` file:
```
/app/P1/* https://your-selfcare-site.netlify.app/app/P1/:splat 200
```

#### **Option B: Nginx Configuration (if using custom server)**
```nginx
location /app/P1/ {
    proxy_pass https://your-selfcare-site.netlify.app/app/P1/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

### **Step 9: Test Deployment**

1. Visit: `https://tinkerbotagency.com/app/P1`
2. Check API health: `https://tinkerbotagency.com/app/P1/api/health`
3. Test registration: `https://tinkerbotagency.com/app/P1/auth/register`
4. Test login: `https://tinkerbotagency.com/app/P1/auth/login`

### **Step 10: Monitor and Maintain**

#### **Netlify Analytics**
- Enable Netlify Analytics in dashboard
- Monitor traffic and performance
- Set up form notifications

#### **Database Monitoring**
- Monitor Neon database usage
- Set up alerts for connection issues
- Regular backups

#### **Performance Monitoring**
- Check Core Web Vitals
- Monitor API response times
- Set up error tracking

## 🔧 **Troubleshooting**

### **Build Issues**
```bash
# Clear Next.js cache
rm -rf .next

# Clear node_modules
rm -rf node_modules package-lock.json
npm install

# Check build locally
npm run build
```

### **Environment Variable Issues**
- Ensure all variables are set in Netlify dashboard
- Check variable names match exactly
- Redeploy after changing environment variables

### **Database Connection Issues**
- Verify Neon connection string
- Check database is accessible
- Test connection with `npm run db:studio`

### **Subdirectory Routing Issues**
- Verify redirects are configured correctly
- Check basePath in next.config.js
- Ensure assetPrefix is set

## 📊 **Performance Optimization**

### **Netlify Features to Enable**
- **Image Optimization**: Automatic WebP conversion
- **Edge Functions**: For API routes
- **Form Handling**: For contact forms
- **Split Testing**: For A/B testing features

### **Caching Strategy**
- Static assets: 1 year cache
- API responses: 5 minutes cache
- Images: 30 days cache
- HTML: 5 minutes cache

## 🎉 **Success!**

Your SelfCare Creature Tracker is now deployed on Netlify and accessible at:
**`https://tinkerbotagency.com/app/P1`**

### **Features Ready:**
- ✅ Cross-platform support (Web/Android/iOS)
- ✅ Real-time Socket.io updates
- ✅ Neon PostgreSQL database
- ✅ Invite/referral system
- ✅ Pet evolution system
- ✅ Community features
- ✅ File upload structure

### **Next Steps:**
1. Create pet assets (images/animations)
2. Test all features
3. Set up monitoring
4. Launch to users!
