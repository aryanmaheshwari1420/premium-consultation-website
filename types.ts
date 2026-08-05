/**
 * Type Definitions
 * All TypeScript interfaces and types used throughout the application
 */

// Navigation Types
export interface NavLink {
  name: string;
  href: string;
  submenu?: NavLink[];
}

// Service Types
export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  benefits?: string[];
  price?: number;
}

// Testimonial Types
export interface Testimonial {
  id?: string;
  name: string;
  position: string;
  company: string;
  content: string;
  avatar?: string;
  rating: number;
}

// Blog Post Types
export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content?: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  featured?: boolean;
  image?: string;
  slug?: string;
}

// FAQ Types
export interface FAQItem {
  question: string;
  answer: string;
}

// Pricing Plan Types
export interface PricingPlan {
  name: string;
  description?: string;
  price: number | null;
  period: string;
  features: string[];
  cta?: string;
  highlighted?: boolean;
}

// Team Member Types
export interface TeamMember {
  id?: string;
  name: string;
  role: string;
  avatar?: string;
  bio?: string;
  email?: string;
  social?: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

// Booking Form Types
export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
}

// Booking Response Types
export interface BookingResponse {
  success: boolean;
  message: string;
  bookingId?: string;
}

// Contact Form Types
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Contact Response Types
export interface ContactResponse {
  success: boolean;
  message: string;
  ticketId?: string;
}

// Newsletter Form Types
export interface NewsletterFormData {
  email: string;
}

// Newsletter Response Types
export interface NewsletterResponse {
  success: boolean;
  message: string;
}

// API Response Types
export interface APIResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

// Pagination Types
export interface PaginationMeta {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

// User Types (if implementing authentication)
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'consultant' | 'user';
  createdAt: Date;
  updatedAt: Date;
}

// Business Hours Types
export interface BusinessHours {
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
}

// Contact Info Types
export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  businessHours: BusinessHours;
}

// Company Info Types
export interface CompanyInfo {
  name: string;
  description: string;
  logo?: string;
  website: string;
  contact: ContactInfo;
  social: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
}

// Feature Card Types
export interface FeatureCard {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
}

// Achievement Types
export interface Achievement {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  number: string;
  label: string;
}

// Process Step Types
export interface ProcessStep {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  order: number;
}

// Certification Types
export interface Certification {
  name: string;
  icon?: string;
  verified?: boolean;
}

// Analytics Event Types
export interface AnalyticsEvent {
  name: string;
  parameters?: Record<string, string | number | boolean>;
}

// Meta Tags Types
export interface MetaTags {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player';
}

// Theme Types
export type Theme = 'light' | 'dark' | 'system';

// Animation Types
export interface AnimationConfig {
  duration: number;
  delay: number;
  ease: string;
}

// Toast Notification Types
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
}

// Form Field Validation Types
export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: unknown) => boolean;
  message?: string;
}

// Select Option Types
export interface SelectOption {
  value: string;
  label: string;
}

// Modal Types
export interface ModalConfig {
  title: string;
  description?: string;
  content: React.ReactNode;
  actions?: Array<{
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary' | 'danger';
  }>;
}

// Breadcrumb Types
export interface Breadcrumb {
  label: string;
  href: string;
  active?: boolean;
}

// Filter Types
export interface Filter {
  key: string;
  value: string | number | boolean;
  operator?: 'eq' | 'contains' | 'gt' | 'lt' | 'gte' | 'lte';
}

// Sort Types
export interface Sort {
  field: string;
  direction: 'asc' | 'desc';
}

// Search Result Types
export interface SearchResult {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
}

// Generic Response Type
export type Response<T> = {
  success: true;
  data: T;
} | {
  success: false;
  error: string;
};
