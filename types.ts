
export enum Category {
  FINANCE = 'Personal Finance',
  TRAVEL = 'Travel',
  MEMOIR = 'Road From Zero Stories',
  LIFESTYLE = 'Lifestyle'
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // HTML content
  category: Category;
  date: string;
  readTime?: string; // Made optional, will be calculated dynamically
  imageUrl: string;
  featured?: boolean;
  views: number;
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  link: string; // Affiliate link
  ctaText: string;
  icon?: string; // For things like "PB", "RH" or Lucide icon names
  logoUrl?: string; // For actual brand logos
  badge?: string; // e.g., "VENTURE X"
  colorClass?: string; // CSS class for gradients/colors
}

export interface BookItem {
  title: string;
  imageUrl: string;
  author?: string;
  link?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  desc: string;
  icon?: string;
}

export interface CountryData {
    id: string; // ISO 3-letter code usually
    name: string;
    year: string;
    description: string;
    link?: string;
}

export interface ForumComment {
  id: string;
  author: string;
  content: string;
  date: string;
  isAuthor?: boolean;
}

export interface ForumPost {
  id: string;
  title: string;
  author: string;
  authorInitial: string;
  category: 'Financial Wins' | 'Vent/Support' | 'Career Advice' | 'Travel Help' | 'General';
  content: string;
  date: string;
  upvotes: number;
  comments: ForumComment[];
}

// Matching db_schema.sql
export interface Subscriber {
  id: string;
  email: string;
  firstName: string;
  status: 'Student' | 'Recent Grad' | 'Working Professional' | 'Entrepreneur';
  interests: string[];
  createdAt: string;
  isActive: boolean;
}

export interface ProductReview {
  id: string;
  productName: string;
  rating: number; // 1 to 5
  review: string;
  affiliateLink: string;
  dateAdded: string;
}
