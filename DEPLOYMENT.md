# Complete Setup and Deployment Guide

## 📋 Table of Contents
1. [Local Development Setup](#local-development-setup)
2. [Environment Configuration](#environment-configuration)
3. [Database Setup](#database-setup)
4. [Email Service Integration](#email-service-integration)
5. [Deployment Options](#deployment-options)
6. [Post-Deployment Checklist](#post-deployment-checklist)
7. [Monitoring & Maintenance](#monitoring--maintenance)

---

## Local Development Setup

### Step 1: Clone and Install
```bash
# Clone the repository
git clone <repository-url>
cd premium-consultation-website

# Install dependencies
npm install

# Or with yarn
yarn install
```

### Step 2: Environment Variables
```bash
# Copy example file
cp .env.example .env.local

# Edit with your values
nano .env.local
```

### Step 3: Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## Environment Configuration

### Required Variables
```env
# Site Configuration
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_API_URL=https://api.yourdomain.com

# Email Service (SendGrid)
SENDGRID_API_KEY=SG.xxxx
SENDGRID_FROM_EMAIL=noreply@yourdomain.com
SENDGRID_TO_EMAIL=hello@yourdomain.com

# Google Analytics
NEXT_PUBLIC_GA_ID=G_xxxxxxxx
```

### Optional Variables
```env
# Payment Processing (Stripe)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx

# Database
DATABASE_URL=postgresql://user:password@localhost/dbname

# Third-party Services
OPENAI_API_KEY=sk_xxx
CALENDLY_API_KEY=xxx
```

---

## Database Setup (Optional)

### PostgreSQL Setup
```bash
# Install PostgreSQL
brew install postgresql  # macOS
sudo apt-get install postgresql  # Ubuntu

# Create database
createdb consultation_db

# Update .env.local
DATABASE_URL=postgresql://user:password@localhost/consultation_db
```

### Prisma Setup (Optional)
```bash
# Install Prisma
npm install @prisma/client prisma

# Initialize Prisma
npx prisma init

# Create migrations
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate
```

---

## Email Service Integration

### SendGrid Setup
1. Create account at [sendgrid.com](https://sendgrid.com)
2. Generate API Key
3. Add to `.env.local`:
```env
SENDGRID_API_KEY=SG.xxxx
SENDGRID_FROM_EMAIL=noreply@yourdomain.com
```

### Alternative: Mailgun
```bash
npm install mailgun.js
```

```env
MAILGUN_API_KEY=xxxx
MAILGUN_DOMAIN=mg.yourdomain.com
```

### Testing Emails Locally
```bash
# Use Mailtrap for testing
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=465
SMTP_USER=xxxx
SMTP_PASS=xxxx
```

---

## Deployment Options

### Option 1: Vercel (Recommended)

**Prerequisites:**
- Vercel account
- GitHub repository

**Steps:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Deploy to production
vercel --prod
```

### Option 2: Docker Deployment

**Create Dockerfile:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

**Deploy:**
```bash
# Build image
docker build -t consultation-website .

# Run container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SITE_URL=https://yourdomain.com \
  -e SENDGRID_API_KEY=SG_xxxx \
  consultation-website
```

### Option 3: AWS EC2

**Setup:**
```bash
# SSH into EC2 instance
ssh -i key.pem ec2-user@your-instance

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repo and setup
git clone <repository>
cd premium-consultation-website
npm install
npm run build

# Start with PM2
npm install -g pm2
pm2 start npm --name "consultation" -- start
pm2 startup
pm2 save
```

### Option 4: Netlify

**Steps:**
1. Connect GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `.next`
4. Add environment variables in Netlify dashboard
5. Deploy

---

## Post-Deployment Checklist

### Security
- [ ] Set up SSL/TLS certificate
- [ ] Enable HTTPS only
- [ ] Configure CORS properly
- [ ] Set security headers
- [ ] Enable WAF (Web Application Firewall)
- [ ] Set up rate limiting
- [ ] Enable CAPTCHA on forms

### SEO
- [ ] Verify Google Search Console
- [ ] Submit sitemap
- [ ] Update robots.txt
- [ ] Add meta tags
- [ ] Set up Google Analytics
- [ ] Add Open Graph tags
- [ ] Configure canonical URLs

### Performance
- [ ] Run Lighthouse audit
- [ ] Optimize images
- [ ] Enable caching
- [ ] Set up CDN
- [ ] Monitor Core Web Vitals
- [ ] Test mobile responsiveness

### Monitoring
- [ ] Set up error tracking (Sentry)
- [ ] Configure uptime monitoring
- [ ] Set up logging
- [ ] Configure alerts
- [ ] Set up backup system

### DNS & Domain
- [ ] Update DNS records
- [ ] Configure MX records for email
- [ ] Set up DKIM/SPF/DMARC
- [ ] Configure domain forwarding
- [ ] Set up email routing

---

## Monitoring & Maintenance

### Set Up Error Tracking
```bash
npm install @sentry/nextjs
```

```typescript
// next.config.ts
import * as Sentry from "@sentry/nextjs";

export default Sentry.withSentryConfig(nextConfig, {
  org: "your-org",
  project: "consultation-website",
});
```

### Set Up Analytics
```typescript
// components/analytics.tsx
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    // Send page view event
    gtag.pageview({ page_path: pathname });
  }, [pathname]);

  return null;
}
```

### Regular Maintenance Tasks
- Weekly: Check error logs and uptime
- Monthly: Review analytics and performance
- Quarterly: Security audit and updates
- Yearly: Full system review and planning

### Backup Strategy
```bash
# Daily backups
0 2 * * * /usr/bin/pg_dump consultation_db | gzip > /backups/db_$(date +\%Y\%m\%d).sql.gz

# Weekly full backups to S3
0 3 * * 0 aws s3 sync /backups s3://my-backups/consultation/
```

### Update Dependencies
```bash
# Check for updates
npm outdated

# Update dependencies
npm update

# Update major versions
npm install -g npm-check-updates
ncu -u
npm install
```

---

## Troubleshooting

### Build Fails
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variables Not Loading
```bash
# Check .env.local exists and is in root
# Restart dev server
npm run dev

# For production, ensure variables are set in deployment platform
```

### Performance Issues
```bash
# Analyze bundle size
npm install -g webpack-bundle-analyzer
npm run build
npm run analyze  # if script exists
```

### Email Not Sending
1. Check SendGrid API key
2. Verify "From" email address
3. Check spam folder
4. Review SendGrid activity log
5. Test with Mailtrap first

---

## Performance Optimization

### Image Optimization
```bash
# Install image optimizer
npm install sharp

# Optimize images
sharp input.jpg --resize 1920 --withMetadata --quality 90 output.jpg
```

### Database Query Optimization
```typescript
// Add indexes
CREATE INDEX idx_email ON users(email);
CREATE INDEX idx_booking_date ON bookings(preferred_date);

// Use connection pooling
// Use query caching
```

### Caching Strategy
```typescript
// Set cache headers
response.headers.set('Cache-Control', 'public, max-age=3600');

// Use Redis for session/data caching
npm install redis
```

---

## Support & Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [SendGrid Integration Guide](https://docs.sendgrid.com)
- [Docker Documentation](https://docs.docker.com)

---

## Emergency Procedures

### Restore from Backup
```bash
# Restore database
gunzip < /backups/db_20240115.sql.gz | psql consultation_db

# Restore application files
aws s3 sync s3://my-backups/consultation/ /app
```

### Rollback Deployment
```bash
# Vercel
vercel rollback

# Manual
git checkout previous-commit
npm run build
npm start
```

### Scale Up
```bash
# Add more server instances
vercel scale memory 1024  # Increase memory if using Vercel

# Use load balancing
# Add more database replicas
```

---

**Last Updated:** January 2024
**Next Review:** January 2025
