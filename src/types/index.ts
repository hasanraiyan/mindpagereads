export interface AffiliateLinks {
  amazon?: string;
  audible?: string;
  appleBooks?: string;
  kobo?: string;
}

export interface BookFrontmatter {
  title: string;
  author: string;
  subtitle?: string;
  category: string;
  tags: string[];
  coverImage: string;
  rating: number; // e.g., 4.8 out of 5
  readingTime: string; // e.g., "8 min read"
  youtubeId?: string;
  youtubeUrl?: string;
  publishedAt: string;
  featured?: boolean;
  affiliateLinks: AffiliateLinks;
  summary: string;
  keyTakeaways: string[];
}

export interface Book extends BookFrontmatter {
  slug: string;
  content: string;
}

export interface CategoryInfo {
  name: string;
  slug: string;
  description: string;
  iconName: string;
  count?: number;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  publishedAt: string;
  duration?: string;
  bookSlug?: string;
}
