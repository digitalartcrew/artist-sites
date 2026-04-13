export interface TourDate {
  month: string;
  day: string;
  year: string;
  name: string;
  venue: string;
  type: string;
  ticketUrl: string;
}

export interface CustomSection {
  id: string;
  imageUrl: string;
  heading: string;
  body: string;
}

export interface ArtistLink {
  id: string;
  platform: string;
  label: string;
  url: string;
}

export interface SiteConfig {
  // Identity
  artistId: string;
  name: string;
  slug: string;
  tagline: string;
  genre: string;
  location: string;

  // Media
  logoUrl: string;
  heroImageUrl: string;
  galleryImages: string[];

  // Link-in-bio links
  links: ArtistLink[];

  // Music
  appleMusicUrl: string;
  itunesArtistId: string; // numeric string — empty if using static albums
  staticAlbums: { title: string; year: string; url: string; artworkUrl: string }[];

  // Videos (YouTube URLs)
  videoLinks: { title: string; url: string }[];

  // Contact
  contactEmail: string;
  contactPhone: string;
  bookingEmail: string;
  pressEmail: string;

  // Bio
  bio: string;

  // Branding
  accentColor: string;
  secondaryColor: string;
  fontChoice: 'oswald' | 'bebas' | 'cormorant' | 'playfair';

  // Dynamic content
  tickerItems: string[];
  tourDates: TourDate[];
  customSections: CustomSection[];
}

export type PartialSiteConfig = Partial<SiteConfig>;

export interface Artist {
  id: string;
  userId: string;
  name: string;
  slug: string;
  createdAt: string;
}

export interface Deployment {
  id: string;
  artistId: string;
  subdomain: string;
  customDomain: string | null;
  status: 'pending' | 'deployed' | 'failed';
  deployedAt: string | null;
}

export interface Subscription {
  id: string;
  artistId: string;
  stripeCustomerId: string;
  stripeSubscriptionId: string;
  plan: 'free' | 'hosting';
  status: 'active' | 'canceled' | 'past_due';
}

export interface UpdateDiff {
  field: string;
  label: string;
  oldValue: string;
  newValue: string;
}
