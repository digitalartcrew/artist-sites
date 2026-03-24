import type { SiteConfig } from './types';

/**
 * Seed configs for the four test artists.
 * These are used as fallbacks when no saved config exists in the file store.
 */
export const DEFAULT_CONFIGS: Record<string, SiteConfig> = {
  'preacher-bishop-test': {
    artistId: 'preacher-bishop-test',
    name: 'Preacher Bishop',
    slug: 'preacher-bishop',
    tagline: 'Straight from the BX — no frills, just bars.',
    genre: 'Hip-Hop',
    location: 'The Bronx, NY',
    accentColor: '#C41E3A',
    secondaryColor: '',
    fontChoice: 'oswald',
    logoUrl: '',
    heroImageUrl: '',
    bio: 'Preacher Bishop is a Bronx-bred MC who has spent over a decade grinding through the independent scene.\n\nHis sound is raw and unfiltered — hip-hop in its purest form.',
    links: [
      { id: 'pb-1', platform: 'apple-music', label: 'Stream on Apple Music', url: 'https://music.apple.com/us/artist/preacher-bishop/1001243712' },
      { id: 'pb-2', platform: 'youtube',     label: 'Watch on YouTube',      url: 'https://www.youtube.com/results?search_query=preacher+bishop+bronx' },
      { id: 'pb-3', platform: 'instagram',   label: 'Follow on Instagram',   url: 'https://instagram.com' },
    ],
    galleryImages: [], videoLinks: [], staticAlbums: [], tourDates: [], customSections: [],
    tickerItems: [], appleMusicUrl: '', itunesArtistId: '',
    contactEmail: '', contactPhone: '', bookingEmail: '', pressEmail: '',
  },
  'gaitta-test': {
    artistId: 'gaitta-test',
    name: 'Gaitta',
    slug: 'gaitta',
    tagline: 'Sound without borders.',
    genre: 'R&B / Soul',
    location: 'New York, NY',
    accentColor: '#C9A84C',
    secondaryColor: '',
    fontChoice: 'bebas',
    logoUrl: '',
    heroImageUrl: '',
    bio: 'Gaitta is a recording artist whose music transcends genre.\n\nDrawing from R&B, soul, and Afrobeat influences, his sound tells stories of travel, growth, and identity.',
    links: [
      { id: 'ga-1', platform: 'apple-music', label: 'Stream on Apple Music', url: 'https://music.apple.com/us/artist/gaitta/200728658' },
      { id: 'ga-2', platform: 'instagram',   label: 'Follow on Instagram',   url: 'https://instagram.com' },
      { id: 'ga-3', platform: 'youtube',     label: 'Watch on YouTube',      url: 'https://www.youtube.com/results?search_query=gaitta+music' },
    ],
    galleryImages: [], videoLinks: [], staticAlbums: [], tourDates: [], customSections: [],
    tickerItems: [], appleMusicUrl: '', itunesArtistId: '',
    contactEmail: '', contactPhone: '', bookingEmail: '', pressEmail: '',
  },
  'valentino-test': {
    artistId: 'valentino-test',
    name: 'Valentino',
    slug: 'valentino',
    tagline: 'Good Energy. Every Time.',
    genre: 'Hip-Hop / Rap',
    location: 'New York, NY',
    accentColor: '#D4AF37',
    secondaryColor: '',
    fontChoice: 'oswald',
    logoUrl: '',
    heroImageUrl: '',
    bio: 'Valentino is a New York-based rapper bringing good energy to every room.\n\nWith projects like Tino Brown and a growing catalog, Valentino is one to watch.',
    links: [
      { id: 'val-1', platform: 'apple-music', label: 'Stream on Apple Music', url: 'https://music.apple.com/us/artist/valentino' },
      { id: 'val-2', platform: 'instagram',   label: 'Follow on Instagram',   url: 'https://instagram.com' },
      { id: 'val-3', platform: 'youtube',     label: 'Watch on YouTube',      url: 'https://www.youtube.com/results?search_query=valentino+good+energy' },
    ],
    galleryImages: [], videoLinks: [], staticAlbums: [], tourDates: [], customSections: [],
    tickerItems: [], appleMusicUrl: '', itunesArtistId: '',
    contactEmail: '', contactPhone: '', bookingEmail: '', pressEmail: '',
  },
  'rich-loyal-test': {
    artistId: 'rich-loyal-test',
    name: 'Rich & Loyal',
    slug: 'rich-and-loyal',
    tagline: 'The Label. The Movement. The Sound.',
    genre: 'Hip-Hop',
    location: 'New York, NY',
    accentColor: '#C41E3A',
    secondaryColor: '#D4AF37',
    fontChoice: 'oswald',
    logoUrl: '',
    heroImageUrl: '',
    bio: 'Rich & Loyal is an independent hip-hop label out of New York City, home to Rich Mo and Preacher Bishop.\n\nFounded on the principles of loyalty and authenticity.',
    links: [
      { id: 'rl-1', platform: 'apple-music', label: 'Stream on Apple Music', url: 'https://music.apple.com/us/artist/rich-loyal' },
      { id: 'rl-2', platform: 'instagram',   label: 'Follow on Instagram',   url: 'https://instagram.com' },
      { id: 'rl-3', platform: 'youtube',     label: 'Watch on YouTube',      url: 'https://www.youtube.com/results?search_query=rich+and+loyal+hiphop' },
    ],
    galleryImages: [], videoLinks: [], staticAlbums: [], tourDates: [], customSections: [],
    tickerItems: [], appleMusicUrl: '', itunesArtistId: '',
    contactEmail: '', contactPhone: '', bookingEmail: '', pressEmail: '',
  },
};

/** Lookup by slug */
export const CONFIG_BY_SLUG: Record<string, SiteConfig> = Object.fromEntries(
  Object.values(DEFAULT_CONFIGS).map(c => [c.slug, c]),
);
