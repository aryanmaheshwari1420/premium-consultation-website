/**
 * Application Constants
 * Centralized location for all application constants
 */

// Site Configuration
export const SITE_NAME = 'Consultation & Services';
export const SITE_DESCRIPTION = 'Premium business consultation and advisory services for companies of all sizes.';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://consultation.example.com';
export const COMPANY_EMAIL = 'hello@consultation.com';
export const COMPANY_PHONE = '+1 (234) 567-890';
export const COMPANY_ADDRESS = '123 Business Avenue, San Francisco, CA 94105';

// Social Media
export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com',
  twitter: 'https://twitter.com',
  linkedin: 'https://linkedin.com',
  instagram: 'https://instagram.com',
};

// Navigation
export const NAVIGATION_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

// Services
export const SERVICES = [
  {
    id: 'business',
    name: 'Business Consultation',
    description: 'Strategic guidance for growth and market expansion',
  },
  {
    id: 'it',
    name: 'IT Consultation',
    description: 'Technology solutions and digital transformation',
  },
  {
    id: 'marketing',
    name: 'Marketing Strategy',
    description: 'Comprehensive marketing and brand solutions',
  },
  {
    id: 'legal',
    name: 'Legal Consultation',
    description: 'Legal compliance and regulatory guidance',
  },
  {
    id: 'financial',
    name: 'Financial Planning',
    description: 'Investment and financial management solutions',
  },
  {
    id: 'startup',
    name: 'Startup Advisory',
    description: 'End-to-end support for new ventures',
  },
];

// Pricing Plans
export const PRICING_PLANS = [
  {
    name: 'Starter',
    price: 2999,
    period: 'per consultation',
    features: [
      'Single consultation session',
      'Up to 2 hours',
      '1 Expert consultant',
      'Basic analysis',
      'Email support',
      '30-day follow-up',
    ],
  },
  {
    name: 'Professional',
    price: 9999,
    period: 'per quarter',
    highlighted: true,
    features: [
      'Monthly consultation sessions',
      'Up to 10 hours/month',
      'Dedicated consultant',
      'Deep analysis & strategy',
      'Priority support',
      'Quarterly reports',
      'Strategy implementation',
      'Team training included',
    ],
  },
  {
    name: 'Enterprise',
    price: null,
    period: 'custom pricing',
    features: [
      'Unlimited consultations',
      'Dedicated team access',
      'Custom solutions',
      'Full implementation support',
      '24/7 premium support',
      'Monthly strategy reviews',
      'Executive coaching',
      'Onsite visits available',
    ],
  },
];

// Time Slots for Booking
export const BOOKING_TIME_SLOTS = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
];

// Business Hours
export const BUSINESS_HOURS = {
  monday: '9:00 AM - 6:00 PM',
  tuesday: '9:00 AM - 6:00 PM',
  wednesday: '9:00 AM - 6:00 PM',
  thursday: '9:00 AM - 6:00 PM',
  friday: '9:00 AM - 6:00 PM',
  saturday: '10:00 AM - 4:00 PM',
  sunday: 'By appointment only',
};

// Testimonials Limit
export const TESTIMONIALS_LIMIT = 10;

// Blog Posts Per Page
export const BLOG_POSTS_PER_PAGE = 9;

// Animation Durations (in ms)
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500,
};

// Animation Delays (in ms)
export const ANIMATION_DELAY = {
  none: 0,
  short: 100,
  normal: 200,
  long: 300,
};

// Form Validation
export const FORM_VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[+]?[\d\s\-()]{10,}$/,
  URL_REGEX: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
  MIN_PASSWORD_LENGTH: 8,
  MIN_MESSAGE_LENGTH: 10,
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

// Error Messages
export const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Please enter a valid phone number',
  PASSWORD_TOO_SHORT: `Password must be at least ${FORM_VALIDATION.MIN_PASSWORD_LENGTH} characters`,
  MESSAGE_TOO_SHORT: `Message must be at least ${FORM_VALIDATION.MIN_MESSAGE_LENGTH} characters`,
  SERVER_ERROR: 'Something went wrong. Please try again later.',
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  BOOKING_SUBMITTED: 'Consultation booked successfully! Check your email for details.',
  MESSAGE_SENT: 'Message sent successfully! We will contact you soon.',
  SUBSCRIPTION_CONFIRMED: 'Thank you for subscribing to our newsletter!',
  PROFILE_UPDATED: 'Profile updated successfully!',
};

// Color Palette
export const COLORS = {
  primary: '#2563EB',
  secondary: '#0F172A',
  accent: '#22C55E',
  white: '#FFFFFF',
  black: '#000000',
};

// Z-Index Layers
export const Z_INDEX = {
  dropdown: 40,
  sticky: 50,
  fixed: 60,
  modal: 70,
  popover: 80,
  notification: 90,
  tooltip: 100,
};

// Breakpoints
export const BREAKPOINTS = {
  xs: '0px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

// Page Metadata
export const PAGE_METADATA = {
  home: {
    title: 'Premium Consultation & Services | Expert Business Solutions',
    description: 'Transform your business with our premium consultation services. Expert advisors in business, IT, marketing, legal, financial, and startup consulting.',
  },
  services: {
    title: 'Our Services | Premium Consultation',
    description: 'Comprehensive consultation services across business, IT, marketing, legal, finance, and startup sectors.',
  },
  about: {
    title: 'About Us | Premium Consultation',
    description: 'Learn about our company story, mission, vision, and the team behind our success.',
  },
  pricing: {
    title: 'Pricing | Premium Consultation',
    description: 'Flexible pricing plans for every business size. Starter, Professional, and Enterprise packages.',
  },
  contact: {
    title: 'Contact Us | Premium Consultation',
    description: 'Get in touch with our team. We are available 24/7 to help you.',
  },
  blog: {
    title: 'Blog | Consultation Insights',
    description: 'Read our latest articles on business strategy, consulting, and industry insights.',
  },
};

// API Endpoints
export const API_ENDPOINTS = {
  bookings: '/api/bookings',
  contact: '/api/contact',
  newsletter: '/api/newsletter',
  // Add more as needed
};

// Feature Flags (for A/B testing, feature releases, etc.)
export const FEATURE_FLAGS = {
  ENABLE_CHAT: true,
  ENABLE_NEWSLETTER: true,
  ENABLE_BLOG: true,
  ENABLE_TESTIMONIALS: true,
  ENABLE_FAQ: true,
  MAINTENANCE_MODE: false,
};
