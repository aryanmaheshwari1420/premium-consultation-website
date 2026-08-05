# Advanced Customization & Feature Implementation Guide

## 📚 Table of Contents
1. [Theming & Branding](#theming--branding)
2. [Adding Payment Processing](#adding-payment-processing)
3. [Implementing User Authentication](#implementing-user-authentication)
4. [Database Integration](#database-integration)
5. [Email Automation](#email-automation)
6. [Analytics & Tracking](#analytics--tracking)
7. [SEO Enhancements](#seo-enhancements)
8. [Performance Tuning](#performance-tuning)

---

## Theming & Branding

### Change Brand Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    600: "#YOUR_PRIMARY_COLOR", // Main brand color
  },
  accent: {
    500: "#YOUR_ACCENT_COLOR",  // Highlight color
  },
  secondary: {
    900: "#YOUR_DARK_COLOR",    // Dark background
  }
}
```

### Change Company Information

Update `src/lib/constants.ts`:

```typescript
export const SITE_NAME = 'Your Company Name';
export const COMPANY_EMAIL = 'your@email.com';
export const COMPANY_PHONE = '+1 (XXX) XXX-XXXX';
export const COMPANY_ADDRESS = 'Your Address';

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/yourpage',
  twitter: 'https://twitter.com/yourhandle',
  linkedin: 'https://linkedin.com/company/yourcompany',
  instagram: 'https://instagram.com/yourhandle',
};
```

### Customize Logo

1. Add your logo to `public/logo.png`
2. Update `src/components/navbar.tsx`:

```typescript
<Image
  src="/logo.png"
  alt="Logo"
  width={40}
  height={40}
  className="rounded-lg"
/>
```

### Change Fonts

Edit `app/layout.tsx`:

```typescript
import { Outfit, Poppins } from 'next/font/google';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });
const poppins = Poppins({ 
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins'
});

export default function RootLayout({ children }) {
  return (
    <html className={`${outfit.variable} ${poppins.variable}`}>
      {/* ... */}
    </html>
  );
}
```

Update Tailwind:

```typescript
fontFamily: {
  sans: ['var(--font-outfit)'],
  heading: ['var(--font-poppins)'],
}
```

---

## Adding Payment Processing

### Stripe Integration

**Install Stripe:**
```bash
npm install @stripe/react-js @stripe/js
```

**Create Payment Component:**
```typescript
// components/payment/checkout-form.tsx
'use client';

import { loadStripe } from '@stripe/js';
import { Elements, CardElement, useElements, useStripe } from '@stripe/react-js';
import { FormEvent } from 'react';

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    const { token } = await stripe.createToken(
      elements.getElement(CardElement)!
    );

    if (token) {
      // Send token to backend
      const response = await fetch('/api/payments', {
        method: 'POST',
        body: JSON.stringify({ 
          token: token.id,
          amount: 9999, // Amount in cents
        }),
      });
      // Handle response
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <button type="submit" disabled={!stripe}>
        Pay Now
      </button>
    </form>
  );
}

export default function PaymentForm() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}
```

**Backend Payment Processing:**
```typescript
// app/api/payments/route.ts
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  const { token, amount } = await request.json();

  try {
    const charge = await stripe.charges.create({
      amount,
      currency: 'usd',
      source: token,
      description: 'Consultation Booking Payment',
    });

    return Response.json({
      success: true,
      chargeId: charge.id,
    });
  } catch (error) {
    return Response.json(
      { success: false, error: (error as Error).message },
      { status: 400 }
    );
  }
}
```

---

## Implementing User Authentication

### NextAuth.js Setup

**Install Dependencies:**
```bash
npm install next-auth@beta
```

**Create Auth Config:**
```typescript
// lib/auth.ts
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      async authorize(credentials) {
        // Validate credentials against database
        const user = await db.user.findUnique({
          where: { email: credentials.email as string },
        });

        if (user && user.password === credentials.password) {
          return user;
        }

        return null;
      },
    }),
  ],
  pages: {
    signIn: '/login',
    error: '/auth-error',
  },
});
```

**Create Login Page:**
```typescript
// app/login/page.tsx
'use client';

import { signIn } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
}
```

---

## Database Integration

### Prisma Setup

**Install Prisma:**
```bash
npm install @prisma/client
npx prisma init
```

**Define Schema:**
```prisma
// prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id    Int     @id @default(autoincrement())
  email String  @unique
  name  String
  bookings Booking[]
}

model Booking {
  id    Int     @id @default(autoincrement())
  userId Int
  user  User    @relation(fields: [userId], references: [id])
  service String
  date  DateTime
  status String
  createdAt DateTime @default(now())
}

model ContactMessage {
  id    Int     @id @default(autoincrement())
  email String
  subject String
  message String
  createdAt DateTime @default(now())
}
```

**Create Database:**
```bash
npx prisma migrate dev --name init
```

**Use in API Routes:**
```typescript
// app/api/bookings/route.ts
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const data = await request.json();

  try {
    const booking = await prisma.booking.create({
      data: {
        userId: data.userId,
        service: data.service,
        date: new Date(data.preferredDate),
        status: 'pending',
      },
    });

    return Response.json({ success: true, booking });
  } catch (error) {
    return Response.json({ error: 'Failed to create booking' }, { status: 400 });
  }
}
```

---

## Email Automation

### SendGrid Templates

**Create Email Template:**
```typescript
// lib/email.ts
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export async function sendBookingConfirmation(
  email: string,
  bookingData: any
) {
  const msg = {
    to: email,
    from: process.env.SENDGRID_FROM_EMAIL!,
    templateId: 'd-xxxxx', // Your template ID
    dynamicTemplateData: {
      service: bookingData.service,
      date: bookingData.date,
      time: bookingData.time,
    },
  };

  try {
    await sgMail.send(msg);
  } catch (error) {
    console.error('Email error:', error);
  }
}
```

### Automated Email Workflows

```typescript
// lib/email-workflows.ts
import { schedule } from 'node-schedule';
import { prisma } from '@/lib/prisma';

// Send reminder 24 hours before booking
export function scheduleBookingReminders() {
  schedule.scheduleJob('0 10 * * *', async () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const bookings = await prisma.booking.findMany({
      where: {
        date: {
          gte: new Date(tomorrow.setHours(0, 0, 0, 0)),
          lt: new Date(tomorrow.setHours(23, 59, 59, 999)),
        },
        status: 'confirmed',
      },
      include: { user: true },
    });

    for (const booking of bookings) {
      await sendBookingReminder(booking.user.email, booking);
    }
  });
}
```

---

## Analytics & Tracking

### Google Analytics

```typescript
// components/analytics.tsx
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    gtag: any;
  }
}

export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_GA_ID) {
      // Initialize GA
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      function gtag() {
        window.dataLayer.push(arguments);
      }
      window.gtag = gtag;
      gtag('js', new Date());
      gtag('config', process.env.NEXT_PUBLIC_GA_ID);
    }
  }, []);

  useEffect(() => {
    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_path: pathname,
      });
    }
  }, [pathname]);

  return null;
}
```

### Custom Event Tracking

```typescript
// lib/analytics.ts
export function trackEvent(eventName: string, eventData?: Record<string, any>) {
  if (window.gtag) {
    window.gtag('event', eventName, eventData);
  }
}

// Usage in components
trackEvent('booking_completed', {
  service: 'Business Consultation',
  value: 9999,
});
```

---

## SEO Enhancements

### Dynamic Meta Tags

```typescript
// lib/seo.ts
import { Metadata } from 'next';

export function generateMetadata(
  title: string,
  description: string,
  image?: string
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: image ? [{ url: image }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
```

### Structured Data (Schema.org)

```typescript
// components/schema.tsx
export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Consultation & Services',
    url: 'https://yourdomain.com',
    logo: 'https://yourdomain.com/logo.png',
    sameAs: [
      'https://facebook.com/yourpage',
      'https://twitter.com/yourhandle',
      'https://linkedin.com/company/yourcompany',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Business Avenue',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      postalCode: '94105',
      addressCountry: 'US',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      telephone: '+1-234-567-890',
      email: 'hello@yourdomain.com',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
```

---

## Performance Tuning

### Image Optimization

```typescript
// components/optimized-image.tsx
import Image from 'next/image';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
}: OptimizedImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      quality={75}
      priority={false}
      loading="lazy"
      placeholder="blur"
      blurDataURL="data:image/jpeg;base64,..."
    />
  );
}
```

### Code Splitting

```typescript
// app/page.tsx
import dynamic from 'next/dynamic';

// Load components only when needed
const BlogSection = dynamic(
  () => import('@/components/blog-section'),
  { loading: () => <p>Loading...</p> }
);

export default function Home() {
  return (
    <>
      {/* Immediate content */}
      <HeroSection />
      {/* Lazy loaded */}
      <BlogSection />
    </>
  );
}
```

### Database Query Optimization

```typescript
// Use Prisma select for specific fields
const bookings = await prisma.booking.findMany({
  select: {
    id: true,
    date: true,
    service: true,
    user: {
      select: {
        name: true,
        email: true,
      },
    },
  },
  take: 10,
  skip: 0,
});
```

---

## Testing

### Unit Tests with Jest

```bash
npm install --save-dev jest @testing-library/react
```

```typescript
// __tests__/utils.test.ts
import { capitalize, truncateText } from '@/lib/utils';

describe('String utilities', () => {
  test('capitalize function', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  test('truncateText function', () => {
    expect(truncateText('Hello World', 5)).toBe('Hello...');
  });
});
```

---

## Monitoring

### Error Tracking with Sentry

```bash
npm install @sentry/nextjs
```

```typescript
// next.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

---

This guide covers the most common customizations and feature implementations. For additional features or integrations, refer to the official documentation of each library.

**Last Updated:** January 2024
