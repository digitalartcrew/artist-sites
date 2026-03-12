import { createClient } from '@supabase/supabase-js';
import type { SiteConfig } from './types';

/** Returns a Supabase client (lazy — safe to call at build time). */
function db() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co';
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'placeholder-anon-key';
  return createClient(url, key);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const supabase = new Proxy({} as any, {
  get: (_t, prop) => {
    const client = db();
    const val = (client as any)[prop];
    return typeof val === 'function' ? val.bind(client) : val;
  },
});

// ── Helpers ────────────────────────────────────────────────────────────────

export async function getSiteConfig(artistId: string): Promise<SiteConfig | null> {
  const { data, error } = await supabase
    .from('site_configs')
    .select('*')
    .eq('artist_id', artistId)
    .single();
  if (error || !data) return null;
  return rowToConfig(data);
}

export async function upsertSiteConfig(artistId: string, config: Partial<SiteConfig>) {
  const row = configToRow(artistId, config);
  const { error } = await supabase
    .from('site_configs')
    .upsert({ ...row, updated_at: new Date().toISOString() }, { onConflict: 'artist_id' });
  if (error) throw error;
}

export async function saveConfigHistory(artistId: string, config: SiteConfig, prompt: string) {
  await supabase.from('config_history').insert({ artist_id: artistId, config, prompt });
}

export async function getConfigHistory(artistId: string) {
  const { data } = await supabase
    .from('config_history')
    .select('*')
    .eq('artist_id', artistId)
    .order('created_at', { ascending: false })
    .limit(20);
  return data ?? [];
}

// ── Row ↔ Config mappers ───────────────────────────────────────────────────

function rowToConfig(row: Record<string, unknown>): SiteConfig {
  return {
    artistId:        String(row.artist_id ?? ''),
    name:            String(row.name ?? ''),
    slug:            String(row.slug ?? ''),
    tagline:         String(row.tagline ?? ''),
    genre:           String(row.genre ?? ''),
    location:        String(row.location ?? ''),
    logoUrl:         String(row.logo_url ?? ''),
    heroImageUrl:    String(row.hero_image_url ?? ''),
    galleryImages:   (row.gallery_images as string[]) ?? [],
    links:           (row.links as SiteConfig['links']) ?? [],
    appleMusicUrl:   String(row.apple_music_url ?? ''),
    itunesArtistId:  String(row.itunes_artist_id ?? ''),
    staticAlbums:    (row.static_albums as SiteConfig['staticAlbums']) ?? [],
    videoLinks:      (row.video_links as SiteConfig['videoLinks']) ?? [],
    contactEmail:    String(row.contact_email ?? ''),
    contactPhone:    String(row.contact_phone ?? ''),
    bookingEmail:    String(row.booking_email ?? ''),
    pressEmail:      String(row.press_email ?? ''),
    bio:             String(row.bio ?? ''),
    accentColor:     String(row.accent_color ?? '#C41E3A'),
    secondaryColor:  String(row.secondary_color ?? ''),
    fontChoice:      (row.font_choice as 'oswald' | 'bebas') ?? 'oswald',
    tickerItems:     (row.ticker_items as string[]) ?? [],
    tourDates:       (row.tour_dates as SiteConfig['tourDates']) ?? [],
    customSections:  (row.custom_sections as SiteConfig['customSections']) ?? [],
  };
}

function configToRow(artistId: string, config: Partial<SiteConfig>) {
  return {
    artist_id:        artistId,
    name:             config.name,
    tagline:          config.tagline,
    genre:            config.genre,
    location:         config.location,
    logo_url:         config.logoUrl,
    hero_image_url:   config.heroImageUrl,
    gallery_images:   config.galleryImages,
    links:            config.links,
    apple_music_url:  config.appleMusicUrl,
    itunes_artist_id: config.itunesArtistId,
    static_albums:    config.staticAlbums,
    video_links:      config.videoLinks,
    contact_email:    config.contactEmail,
    contact_phone:    config.contactPhone,
    booking_email:    config.bookingEmail,
    press_email:      config.pressEmail,
    bio:              config.bio,
    accent_color:     config.accentColor,
    secondary_color:  config.secondaryColor,
    font_choice:      config.fontChoice,
    ticker_items:     config.tickerItems,
    tour_dates:       config.tourDates,
    custom_sections:  config.customSections,
  };
}
