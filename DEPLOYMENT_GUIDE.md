# 🚀 Deployment Guide - Hoa Lu City Hotel

## 📋 Pre-deployment Checklist

- ✅ Turso database created and configured
- ✅ Environment variables set up
- ✅ Database scripts executed
- ✅ Local development tested
- ✅ GitHub repository created

## 🔧 Step 1: Push to GitHub

1. **Initialize Git repository** (if not already done)
   \`\`\`bash
   git init
   git add .
   git commit -m "Initial commit: Hoa Lu City Hotel website"
   \`\`\`

2. **Create GitHub repository**
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name: `hoa-lu-city-hotel`
   - Description: "Modern hotel booking website with Next.js and Turso"
   - Make it public or private as needed

3. **Push to GitHub**
   \`\`\`bash
   git remote add origin https://github.com/yourusername/hoa-lu-city-hotel.git
   git branch -M main
   git push -u origin main
   \`\`\`

## 🌐 Step 2: Deploy to Vercel

### Option A: Automatic Deployment (Recommended)

1. **Go to Vercel Dashboard**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub

2. **Import Project**
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Environment Variables**
   Add these in Vercel dashboard:
   \`\`\`
   TURSO_DATABASE_URL = libsql://database-green-car-vercel-icfg-feldv82f49fo1omxy8sn7r2q.aws-us-east-1.turso.io
   TURSO_AUTH_TOKEN = eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9...
   NEXT_PUBLIC_APP_URL = https://your-project.vercel.app
   \`\`\`

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live!

### Option B: Vercel CLI

1. **Install Vercel CLI**
   \`\`\`bash
   npm i -g vercel
   \`\`\`

2. **Login and Deploy**
   \`\`\`bash
   vercel login
   vercel --prod
   \`\`\`

## 🗄️ Step 3: Database Setup on Production

Your database is already configured with Turso, but verify:

1. **Test Database Connection**
   \`\`\`bash
   turso db shell database-green-car --execute "SELECT COUNT(*) FROM room_types;"
   \`\`\`

2. **Verify Data**
   Check that all tables have data:
   - Room types: 4 entries
   - Rooms: 14 entries  
   - Customers: 5 entries
   - Bookings: 5 entries

## 🔒 Step 4: Security & Environment Variables

### Vercel Environment Variables
Set these in your Vercel project settings:

\`\`\`
TURSO_DATABASE_URL (Production)
TURSO_AUTH_TOKEN (Production)
NEXT_PUBLIC_APP_URL (Production)
\`\`\`

### GitHub Secrets (for CI/CD)
Add these to GitHub repository secrets:

\`\`\`
TURSO_DATABASE_URL
TURSO_AUTH_TOKEN
VERCEL_TOKEN
VERCEL_ORG_ID
VERCEL_PROJECT_ID
\`\`\`

## 🧪 Step 5: Testing Production

1. **Test Homepage**
   - Hero slideshow works
   - Navigation functions
   - Images load properly

2. **Test Booking Flow**
   - Room selection
   - Date validation
   - Form submission
   - Database integration

3. **Test API Endpoints**
   \`\`\`bash
   curl https://your-site.vercel.app/api/rooms
   curl https://your-site.vercel.app/api/rooms?checkIn=2024-02-01&checkOut=2024-02-03
   \`\`\`

## 📊 Step 6: Monitoring & Analytics

### Vercel Analytics
- Enable in Vercel dashboard
- Monitor performance and usage

### Database Monitoring
- Check Turso dashboard for query performance
- Monitor database usage and limits

## 🔄 Step 7: Continuous Deployment

The GitHub Actions workflow will:
- ✅ Run on every push to main
- ✅ Install dependencies
- ✅ Build the project
- ✅ Deploy to Vercel automatically

## 🚨 Troubleshooting

### Common Issues:

1. **Build Fails**
   - Check environment variables are set
   - Verify database connection
   - Check for TypeScript errors

2. **Database Connection Error**
   - Verify TURSO_DATABASE_URL format
   - Check TURSO_AUTH_TOKEN is valid
   - Ensure database exists

3. **Images Not Loading**
   - Check image paths in public folder
   - Verify Next.js Image component usage

4. **API Routes 500 Error**
   - Check server logs in Vercel
   - Verify database queries
   - Test locally first

## 📈 Performance Optimization

1. **Enable Vercel Speed Insights**
2. **Optimize images** with Next.js Image component
3. **Use Turso edge locations** for faster queries
4. **Enable caching** for static content

## 🎯 Post-Deployment Tasks

- [ ] Test all functionality
- [ ] Set up custom domain (optional)
- [ ] Configure email notifications
- [ ] Add payment integration
- [ ] Set up monitoring alerts
- [ ] Create admin dashboard

## 📞 Support

If you encounter issues:
1. Check Vercel deployment logs
2. Review Turso database logs
3. Test locally with same environment variables
4. Check GitHub Actions for CI/CD issues

---

**🎉 Congratulations! Your hotel website is now live!**
\`\`\`
https://your-project.vercel.app
\`\`\`
