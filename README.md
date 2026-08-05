# Premium Consultation & Services Website

A production-ready, modern, and responsive website for a consultation & services company. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🎯 Features

### Core Features
- ✨ **Modern Design** - Clean, minimal UI inspired by Apple, Stripe, Notion, Linear
- 🎨 **Dark/Light Mode** - Built-in theme switching with next-themes
- 📱 **Fully Responsive** - Mobile, tablet, and desktop optimized
- ⚡ **Fast Performance** - Optimized for Lighthouse scores > 90
- 🔍 **SEO Optimized** - Meta tags, Open Graph, structured data
- ♿ **Accessibility** - WCAG 2.1 compliant
- 🎭 **Smooth Animations** - Framer Motion micro-interactions
- 💎 **Glassmorphism** - Modern glass effect components

### Pages Included
1. **Home** - Hero section, services overview, testimonials, FAQ, CTA
2. **Services** - Detailed service descriptions and benefits
3. **About** - Company story, mission, vision, team, achievements
4. **Pricing** - Three-tier pricing with feature comparison
5. **Consultation Booking** - Form with date/time selection and confirmation
6. **Contact** - Contact form, location info, business hours
7. **Blog** - Article grid with featured post
8. **Privacy Policy** - GDPR-compliant privacy terms
9. **Terms & Conditions** - Legal terms for services
10. **404 Page** - Beautiful not found page

### Components
- 🧭 **Navbar** - Sticky navigation with mega menu
- 📌 **Footer** - Comprehensive footer with links and newsletter
- 💬 **Floating Chat** - Live chat placeholder
- 🍪 **Cookie Consent** - GDPR-compliant banner
- 📋 **Forms** - Consultation, contact, and newsletter forms
- 🎬 **Testimonials** - Auto-playing slider with navigation
- ⏱️ **Process Timeline** - Visual step-by-step process
- ❓ **FAQ Accordion** - Expandable Q&A sections
- 🔔 **Toast Notifications** - User feedback messages

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn package manager

### Installation

1. **Clone/Extract Project**
```bash
cd premium-consultation-website
```

2. **Install Dependencies**
```bash
npm install
# or
yarn install
```

3. **Set Environment Variables**
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=https://your-api.com
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

4. **Run Development Server**
```bash
npm run dev
# or
yarn dev
```

5. **Open Browser**
Navigate to `http://localhost:3000`

## 📦 Project Structure

```
src/
├── app/
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Home page
│   ├── globals.css                # Global styles
│   ├── about/page.tsx             # About page
│   ├── services/page.tsx          # Services page
│   ├── pricing/page.tsx           # Pricing page
│   ├── booking/page.tsx           # Booking page
│   ├── contact/page.tsx           # Contact page
│   ├── blog/page.tsx              # Blog page
│   ├── privacy/page.tsx           # Privacy policy
│   ├── terms/page.tsx             # Terms & conditions
│   └── not-found.tsx              # 404 page
│
├── components/
│   ├── navbar.tsx                 # Navigation bar
│   ├── footer.tsx                 # Footer
│   ├── floating-chat.tsx          # Chat widget
│   ├── cookie-consent.tsx         # Cookie banner
│   ├── providers.tsx              # Theme & providers
│   │
│   ├── home/
│   │   ├── hero-section.tsx       # Hero with CTA
│   │   ├── about-preview.tsx      # Company intro
│   │   ├── services-section.tsx   # Services grid
│   │   ├── why-choose-us.tsx      # Feature cards
│   │   ├── process-timeline.tsx   # 5-step process
│   │   ├── testimonial-slider.tsx # Client testimonials
│   │   ├── faq-section.tsx        # FAQ accordion
│   │   └── cta-banner.tsx         # Final CTA
│   │
│   ├── forms/
│   │   ├── booking-form.tsx       # Consultation booking
│   │   ├── contact-form.tsx       # Contact form
│   │   └── newsletter-form.tsx    # Newsletter signup
│   │
│   └── ui/
│       └── button.tsx             # Reusable button component

Configuration Files:
├── next.config.ts                 # Next.js configuration
├── tailwind.config.ts             # Tailwind CSS config
├── tsconfig.json                  # TypeScript config
├── postcss.config.js              # PostCSS config
├── .eslintrc.json                 # ESLint config
└── package.json                   # Dependencies
```

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  primary: {
    600: "#2563EB",    // Main brand color
  },
  accent: {
    500: "#22C55E",    // Highlight color
  },
  secondary: {
    900: "#0F172A",    // Dark background
  }
}
```

### Content
- **Company Info**: Update in `components/footer.tsx` and `app/about/page.tsx`
- **Services**: Modify arrays in component files (e.g., `servicesDetail` in `services/page.tsx`)
- **Team**: Add team members in `app/about/page.tsx`
- **Testimonials**: Update testimonials array in `components/home/testimonial-slider.tsx`
- **FAQ**: Modify `faqItems` array in `components/home/faq-section.tsx`

### Forms
- **API Integration**: Update form handlers in `components/forms/*` components
- **Email Service**: Integrate with services like SendGrid, Mailgun, or AWS SES
- **Validation**: Modify validation rules in form components using react-hook-form

### Images & Media
1. Replace placeholder images in `/public` directory
2. Update image imports in components
3. Optimize images using Next.js Image component

### SEO
- Update metadata in each page's `layout.tsx` or page file
- Modify site URL in metadata configurations
- Create `sitemap.xml` in public folder
- Create `robots.txt` in public folder

## 📱 Responsive Breakpoints

```
Mobile:    < 640px   (sm)
Tablet:    640px - 1024px (md, lg)
Desktop:   > 1024px  (lg, xl, 2xl)
```

## 🔧 Build & Deploy

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Other Platforms
- **Netlify**: Connect GitHub repo and deploy
- **AWS Amplify**: Upload build folder
- **Docker**: Use Node.js 18 image

## 📊 Performance Optimization

### Already Included
- ✅ Image optimization with next/image
- ✅ Code splitting and lazy loading
- ✅ CSS-in-JS with Tailwind
- ✅ Minification and compression
- ✅ Font optimization
- ✅ Meta tag optimization

### Additional Optimizations
- Consider implementing server-side caching
- Add CDN for static assets
- Use analytics (Google Analytics, Mixpanel)
- Implement service workers for PWA

## 🔐 Security Best Practices

- ✅ Content Security Policy headers
- ✅ XSS protection
- ✅ CSRF protection via forms
- ✅ Secure cookie handling
- ✅ Environment variables for secrets

### To Implement
- Add rate limiting for forms
- Implement CAPTCHA (reCAPTCHA v3)
- Use HTTPS only
- Regular security audits

## 📧 Email Integration

### For Forms
Add your email service credentials:

```typescript
// Example: SendGrid
import sendgrid from '@sendgrid/mail';

sendgrid.setApiKey(process.env.SENDGRID_API_KEY);

// In your API route
await sendgrid.send({
  to: 'hello@consultation.com',
  from: 'noreply@consultation.com',
  subject: 'New Booking',
  html: /* html content */
});
```

## 🎯 Feature Implementation Guide

### Adding a New Service
1. Add service object to services array in `components/home/services-section.tsx`
2. Update icon import from `lucide-react`
3. Add detailed section in `app/services/page.tsx`
4. Update FAQ with service-specific questions

### Adding Team Members
1. Add member object to `teamMembers` array in `app/about/page.tsx`
2. Update avatar emoji or add actual image
3. Update role and name

### Adding Blog Posts
1. Add post object to `blogPosts` array in `app/blog/page.tsx`
2. Create individual blog post page (optional)
3. Add metadata and SEO tags

### Integrating Analytics
```typescript
// app/layout.tsx
import { GoogleAnalytics } from '@next/third-parties/google';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="GA_ID" />
      </body>
    </html>
  );
}
```

## 🔗 Third-Party Integrations

### Recommended Services
- **Email**: SendGrid, Mailgun, or AWS SES
- **Payments**: Stripe, PayPal, or Square
- **CRM**: HubSpot, Pipedrive, or Salesforce
- **Calendar**: Calendly or Acuity Scheduling
- **Analytics**: Google Analytics, Mixpanel, or Amplitude
- **Chat**: Intercom, Zendesk, or Crisp

## 🐛 Troubleshooting

### Common Issues

**Port 3000 already in use**
```bash
npm run dev -- -p 3001
```

**Module not found errors**
```bash
rm -rf node_modules
npm install
```

**Build errors**
```bash
npm run type-check
npm run lint
```

**Dark mode not working**
Ensure `ThemeProvider` is in `components/providers.tsx` and configured in `layout.tsx`

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Guide](https://www.framer.com/motion/)
- [React Hook Form](https://react-hook-form.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📄 License

This project is provided as-is for commercial use. Modify and customize as needed for your business.

## 🤝 Support

For issues or questions:
1. Check existing documentation
2. Review code comments
3. Refer to component prop types
4. Check Next.js and library documentation

## 🎁 Bonus Features to Add

- [ ] Booking calendar integration (Calendly API)
- [ ] Payment processing (Stripe)
- [ ] CRM integration (HubSpot)
- [ ] Video testimonials
- [ ] Case studies section
- [ ] Resource library/downloads
- [ ] Webinar registration
- [ ] Client dashboard
- [ ] Email notifications
- [ ] Multi-language support

## ✅ Pre-Launch Checklist

- [ ] Update all company information
- [ ] Replace placeholder images
- [ ] Set up email service
- [ ] Configure analytics
- [ ] Add team members
- [ ] Customize colors and branding
- [ ] Test all forms
- [ ] Check mobile responsiveness
- [ ] Run Lighthouse audit
- [ ] Set up domain
- [ ] Configure SSL certificate
- [ ] Add Google Search Console
- [ ] Set up backups
- [ ] Configure monitoring

## 🎉 Deployment Summary

This is a production-ready application that can be deployed immediately. It includes:
- All necessary configuration files
- Optimized build settings
- SEO best practices
- Mobile responsiveness
- Dark/light mode support
- Form handling
- Email integration ready
- Analytics ready
- Security headers
- Performance optimizations

Simply customize the content, integrate your services, and deploy!

---

**Built with ❤️ for Premium Consultation & Services**

Last Updated: January 2024
