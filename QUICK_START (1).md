# Quick Start Guide - 5 Minutes Setup

## 🚀 Get Running in 5 Minutes

### Step 1: Install Dependencies (1 min)
```bash
npm install
```

### Step 2: Setup Environment (1 min)
```bash
cp .env.example .env.local
# Edit .env.local with your values
```

### Step 3: Run Development Server (1 min)
```bash
npm run dev
```

### Step 4: Open in Browser (1 min)
Visit `http://localhost:3000`

### Step 5: Start Customizing (1 min)
- Edit `src/lib/constants.ts` for site content
- Modify `tailwind.config.ts` for colors
- Update `src/components/navbar.tsx` for navigation

---

## 🎨 Common Customizations

### Change Site Name
File: `src/lib/constants.ts`
```typescript
export const SITE_NAME = 'Your Company Name';
export const COMPANY_EMAIL = 'your@email.com';
```

### Change Colors
File: `tailwind.config.ts`
```typescript
primary: {
  600: "#YOUR_COLOR", // Change this
}
```

### Change Services
File: `src/lib/constants.ts`
```typescript
export const SERVICES = [
  {
    id: 'service1',
    name: 'Your Service',
    description: 'Service description',
  },
  // Add more...
];
```

### Change Pricing
File: `src/lib/constants.ts`
```typescript
export const PRICING_PLANS = [
  {
    name: 'Your Plan',
    price: 9999,
    // ...
  },
];
```

---

## 📁 Key Files to Know

```
src/
├── app/
│   ├── page.tsx                 ← Home page
│   ├── about/page.tsx           ← About page
│   ├── services/page.tsx        ← Services page
│   └── pricing/page.tsx         ← Pricing page
├── components/
│   ├── navbar.tsx               ← Navigation
│   ├── footer.tsx               ← Footer
│   └── home/                    ← Home page sections
└── lib/
    ├── constants.ts             ← Site content
    ├── utils.ts                 ← Helper functions
    └── types.ts                 ← TypeScript types
```

---

## 🧪 Test Features

### Forms
- Go to `/booking` to test the booking form
- Go to `/contact` to test the contact form
- Forms show validation errors in real-time

### Dark Mode
- Click the moon/sun icon in navbar to toggle theme
- Try different pages in both modes

### Mobile Responsiveness
- Open DevTools (F12) and toggle device toolbar
- Check all pages on mobile, tablet, and desktop

### Animations
- Scroll through pages to see animations
- Hover over buttons and cards for micro-interactions

---

## 🔧 Build & Deploy

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
1. Push code to GitHub
2. Connect repo to Netlify
3. Set build command: `npm run build`
4. Deploy

---

## 📝 Adding New Content

### Add a New Service
1. Update services array in `src/lib/constants.ts`
2. Add service details in `src/app/services/page.tsx`

### Add Team Member
1. Update array in `src/app/about/page.tsx`
2. Add avatar emoji or image

### Add FAQ
1. Update FAQ array in `src/components/home/faq-section.tsx`
2. Done - accordion will auto-update

### Add Blog Post
1. Update blogPosts array in `src/app/blog/page.tsx`
2. Done - grid will auto-update

---

## 🔒 Environment Variables Needed

```env
# Essential
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

# For Email (SendGrid)
SENDGRID_API_KEY=SG_xxxx
SENDGRID_FROM_EMAIL=noreply@yourdomain.com

# For Analytics
NEXT_PUBLIC_GA_ID=G_xxxx
```

---

## ✅ Pre-Launch Checklist

Before going live:

- [ ] Update site name and colors
- [ ] Update contact information
- [ ] Update team member info
- [ ] Replace placeholder images
- [ ] Add actual services content
- [ ] Update pricing
- [ ] Setup email service (SendGrid)
- [ ] Add Google Analytics ID
- [ ] Test all forms
- [ ] Test on mobile
- [ ] Run Lighthouse audit
- [ ] Set up domain/SSL
- [ ] Deploy to production

---

## 🆘 Common Issues & Fixes

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

### Module Not Found
```bash
rm -rf node_modules .next
npm install
```

### Dark Mode Not Working
- Restart dev server
- Check `components/providers.tsx` has ThemeProvider

### Images Not Loading
- Add images to `public/` folder
- Update image imports

### Forms Not Working
- Check `.env.local` has email keys
- Check form handler in component

---

## 📚 Documentation

- **Main Docs**: See `README.md`
- **Deployment**: See `DEPLOYMENT.md`
- **Advanced**: See `ADVANCED_GUIDE.md`
- **Next.js**: https://nextjs.org/docs
- **Tailwind**: https://tailwindcss.com/docs

---

## 🎯 Next Steps

1. **Customize**: Edit content in `src/lib/constants.ts`
2. **Test**: Run `npm run dev` and check pages
3. **Build**: Run `npm run build` to create production build
4. **Deploy**: Follow deployment guide for your platform
5. **Integrate**: Add email service and analytics
6. **Launch**: Set up domain and go live

---

## 💡 Pro Tips

✨ **Colors**: Change one color in `tailwind.config.ts` to rebrand
📱 **Mobile**: Everything is mobile-first responsive
🎬 **Animations**: Built-in with Framer Motion
📧 **Email**: Ready to integrate with SendGrid
🔍 **SEO**: Meta tags on every page
📊 **Analytics**: Google Analytics ready

---

## 🚀 You're Ready!

Your premium consultation website is ready to customize and deploy. Everything is set up - just add your content and deploy!

Questions? Check the documentation files or refer to Next.js/Tailwind docs.

**Happy Building! 🎉**

---

**Built with ❤️ for Premium Consultation Services**  
Last Updated: January 2024
