/** All content types managed through the Link Stage App CMS */

export interface CmsTrack {
  id: string;
  title: string;
  duration: string;         // "3:56"
  albumArt: string;         // URL
  albumArtColor: string;    // hex, e.g. "#1A0D00"
  isVaultOnly: boolean;
  genre: string;
  releaseYear: string;
  previewUrl: string;
  appleUrl: string;
  lyrics?: string;
}

export interface CmsGig {
  id: string;
  venue: string;
  city: string;
  country: string;
  date: string;       // "May 10, 2026"
  month: string;      // "MAY"
  day: string;        // "10"
  ticketUrl: string;
  isSoldOut: boolean;
}

export interface CmsBlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;       // "Apr 5, 2026"
  readTime: string;   // "6 min read"
  coverColor: string; // hex
  category: string;   // "LEGACY", "STUDIO DIARY", etc.
  content?: string;   // full markdown body
}

export interface CmsVaultItem {
  id: string;
  title: string;
  type: 'track' | 'video' | 'session' | 'document';
  date: string;       // "Apr 2026"
  coverColor: string;
  duration?: string;  // "3:47"
  url?: string;       // access URL
}

export interface CmsMerchItem {
  id: string;
  name: string;
  price: string;      // "$65"
  category: 'apparel' | 'vinyl' | 'accessories';
  imageUrl: string;
  gradient: [string, string]; // fallback gradient colors
  isNew: boolean;
  isSoldOut: boolean;
}

export interface CmsProfile {
  name: string;
  tagline: string;
  location: string;
  bio: string;
  appleUrl: string;
  bookingEmail: string;
  foundationEmail: string;
  photoUrl: string;       // primary photo
  photo2Url: string;      // secondary photo
  iconUrl: string;        // app icon
}

export interface CmsHero {
  announcementTitle: string;  // "OFFICIAL ANNOUNCEMENT"
  announcementBody: string;   // "THE URBAN WORLD TOUR — TICKETS LIVE"
  ctaText: string;            // "GET TICKETS"
  isLive: boolean;
  viewerCount: string;        // "91.9K"
  liveEventTitle: string;     // shown during live
}

export interface CmsData {
  artistId: string;
  slug: string;             // used as public API key  (e.g. "ric-jilla")
  profile: CmsProfile;
  hero: CmsHero;
  tracks: CmsTrack[];
  gigs: CmsGig[];
  blogPosts: CmsBlogPost[];
  vaultItems: CmsVaultItem[];
  merch: CmsMerchItem[];
  updatedAt: string;
}
