// src/types.ts
export interface ShortenedLink {
  id: string; // Maps to _id
  originalUrl: string; // Maps to longUrl
  shortUrl: string; // Constructed as https://short.ly/shortCode
  shortCode: string;
  clicks: number;
  createdAt: Date;
  lastClickedAt?: Date; // Optional, as it may not always be present
}

export interface Stats {
  totalLinks: number;
  totalClicks: number;
  mostPopular: ShortenedLink | null;
}