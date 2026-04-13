import type { SiteConfig, ArtistLink } from './types';

function escapeHtml(str: string): string {
  return (str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getYouTubeEmbed(url: string): string {
  const patterns = [
    /(?:youtube\.com|music\.youtube\.com)\/watch\?.*v=([^&\s]+)/,
    /youtu\.be\/([^\s?/]+)/,
    /youtube\.com\/embed\/([^\s?/]+)/,
    /youtube\.com\/shorts\/([^\s?/]+)/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m?.[1]) return `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0`;
  }
  return '';
}

// ── Platform icons (inline SVG 24×24) ───────────────────────────────────────

const PLATFORM_ICONS: Record<string, string> = {
  spotify: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.516 17.313c-.213.342-.666.45-1.008.237-2.762-1.688-6.24-2.07-10.334-1.133-.394.09-.79-.154-.879-.549-.09-.394.153-.79.548-.879 4.484-1.025 8.332-.583 11.435 1.317.343.213.451.666.238 1.007zm1.472-3.272c-.268.43-.84.564-1.27.296C14.807 12.39 11.004 11.88 7 12.954c-.496.132-.99-.16-1.123-.655-.132-.496.16-.99.655-1.123C11.101 9.99 15.376 10.56 18.7 12.77c.43.268.564.84.288 1.271zm.127-3.408C15.537 8.36 9.855 8.164 6.44 9.197c-.59.18-1.215-.152-1.394-.742-.18-.59.15-1.215.74-1.394 3.926-1.195 10.451-.963 14.573 1.628.526.312.7.994.387 1.52-.31.525-.993.699-1.52.386z"/></svg>`,
  'apple-music': `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026C4.786.07 4.043.15 3.34.428 2.004.958 1.04 1.88.475 3.208c-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.712.177 1.409.5 2.053.46.888 1.16 1.553 2.08 1.976.625.29 1.29.422 1.97.454.48.02.963.04 1.444.04h11.99c.492 0 .98-.013 1.468-.055.647-.057 1.286-.2 1.87-.5.902-.464 1.572-1.155 1.964-2.09.23-.552.336-1.13.394-1.72.04-.427.048-.855.048-1.283V6.12c-.014-.398-.043-.795-.106-1.186C22.97 3.35 22.27 2.04 21 1.2 20.16.64 19.17.28 18.14.1c-.3-.054-.602-.082-.906-.1H6.77c-.303.018-.605.046-.905.1C3.832.477 2.6 1.368 1.735 2.6c-.537.77-.85 1.675-.975 2.607-.056.42-.077.843-.08 1.267v11.05c.003.424.024.847.08 1.268.125.932.438 1.837.975 2.607.865 1.232 2.097 2.123 3.13 2.4.3.054.602.082.905.1h10.47c.302-.018.604-.046.904-.1 1.033-.277 2.265-1.168 3.13-2.4.537-.77.85-1.675.975-2.607.056-.42.077-.844.08-1.268V6.474c-.003-.117-.01-.234-.02-.35zM9.61 17.1V6.9l7.44 5.1z"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
  tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z"/></svg>`,
  twitter: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  soundcloud: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.175 12.225c-.017 0-.034.002-.05.004l-.055-.585C.694 10.626.5 9.55.5 8.45c0-3.59 2.91-6.5 6.5-6.5 1.8 0 3.43.73 4.62 1.91A8.5 8.5 0 0115 2.45c4.69 0 8.5 3.81 8.5 8.5 0 .77-.1 1.51-.29 2.21H1.175z"/></svg>`,
  bandcamp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M0 18.75l7.437-13.5H24l-7.438 13.5z"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
  threads: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 013.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.583-1.288-.878-2.301-.885-1.027 0-1.97.41-2.577 1.126l-1.601-1.4c.853-1.01 2.17-1.62 3.786-1.62 3.552 0 5.561 2.235 5.704 6.302z"/></svg>`,
  website: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>`,
  email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/></svg>`,
  custom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>`,
};

function getPlatformIcon(platform: string): string {
  return PLATFORM_ICONS[platform] ?? PLATFORM_ICONS.custom;
}

export function generateSiteHtml(config: SiteConfig): string {
  const accent    = config.accentColor  || '#C4768A';
  const secondary = config.secondaryColor && config.secondaryColor !== config.accentColor
    ? config.secondaryColor
    : accent;
  const links      = config.links         ?? [];
  const hasHero    = !!config.heroImageUrl;
  const hasBio     = !!(config.bio?.trim());
  const hasAlbums  = !!(config.staticAlbums?.length);
  const hasVideos  = !!(config.videoLinks?.length);
  const hasTour    = !!(config.tourDates?.length);
  const hasGallery = !!(config.galleryImages?.length);
  const hasTicker  = !!(config.tickerItems?.length);
  const hasContact = !!(config.contactEmail || config.bookingEmail || config.pressEmail);
  const hasLinks   = links.length > 0;
  const initial    = (config.name ?? '?').charAt(0).toUpperCase();

  // ── Font setup ──────────────────────────────────────────────────────────────
  type FontChoice = 'cormorant' | 'playfair' | 'oswald' | 'bebas';
  const fc = (config.fontChoice as FontChoice) ?? 'cormorant';

  const fontMeta: Record<FontChoice, { gf: string; family: string; size: string; transform: string; spacing: string }> = {
    cormorant: {
      gf:        'Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700',
      family:    "'Cormorant Garamond', Georgia, serif",
      size:      'clamp(3.5rem, 13vw, 8.5rem)',
      transform: 'none',
      spacing:   '-0.02em',
    },
    playfair: {
      gf:        'Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700',
      family:    "'Playfair Display', Georgia, serif",
      size:      'clamp(3rem, 11vw, 7.5rem)',
      transform: 'none',
      spacing:   '-0.02em',
    },
    oswald: {
      gf:        'Oswald:wght@400;500;600;700',
      family:    "'Oswald', sans-serif",
      size:      'clamp(3rem, 11vw, 7rem)',
      transform: 'uppercase',
      spacing:   '0.04em',
    },
    bebas: {
      gf:        'Bebas+Neue',
      family:    "'Bebas Neue', sans-serif",
      size:      'clamp(4rem, 15vw, 10rem)',
      transform: 'uppercase',
      spacing:   '0.02em',
    },
  };

  const font      = fontMeta[fc] ?? fontMeta.cormorant;
  const googleUrl = `https://fonts.googleapis.com/css2?family=${font.gf}&family=Inter:wght@300;400;500;600&display=swap`;

  // ── Ticker ──────────────────────────────────────────────────────────────────
  const tickerGroupHtml = hasTicker
    ? config.tickerItems.map(t =>
        `<span>${escapeHtml(t)}</span><span class="ts">✦</span>`
      ).join('')
    : '';

  const tickerHtml = hasTicker ? `
<div class="ticker-wrap" aria-hidden="true">
  <div class="ticker">
    <div class="tg">${tickerGroupHtml}</div>
    <div class="tg" aria-hidden="true">${tickerGroupHtml}</div>
  </div>
</div>` : '';

  // ── Bio ─────────────────────────────────────────────────────────────────────
  const bioHtml = hasBio ? `
<section class="section" id="bio">
  <p class="section-label">About</p>
  <h2 class="section-heading">The Artist</h2>
  <div class="bio-text">
    ${config.bio.split('\n\n').map(p => `<p>${escapeHtml(p)}</p>`).join('')}
  </div>
</section>` : '';

  // ── Links ───────────────────────────────────────────────────────────────────
  const linksHtml = hasLinks ? `
<section class="section" id="links">
  <p class="section-label">Connect</p>
  <div class="links">
    ${links.map(link => `
    <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="link-card">
      <span class="li">${getPlatformIcon(link.platform)}</span>
      <span class="ll">${escapeHtml(link.label)}</span>
      <span class="la"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></span>
    </a>`).join('')}
  </div>
</section>` : '';

  // ── Albums ──────────────────────────────────────────────────────────────────
  const albumsHtml = hasAlbums ? `
<section class="section" id="music">
  <p class="section-label">Music</p>
  <h2 class="section-heading">Discography</h2>
  <div class="albums-grid">
    ${config.staticAlbums.map(album => `
    <a href="${escapeHtml(album.url || '#')}" target="_blank" rel="noopener noreferrer" class="album-card">
      <div class="album-art">
        ${album.artworkUrl
          ? `<img src="${escapeHtml(album.artworkUrl)}" alt="${escapeHtml(album.title)}" loading="lazy"/>`
          : `<div class="album-placeholder"><span>${escapeHtml(initial)}</span></div>`}
        <div class="album-overlay"><span class="play-btn">&#9654;</span></div>
      </div>
      <div class="album-info">
        <p class="album-title">${escapeHtml(album.title)}</p>
        <p class="album-year">${escapeHtml(album.year)}</p>
      </div>
    </a>`).join('')}
  </div>
</section>` : '';

  // ── Videos ──────────────────────────────────────────────────────────────────
  const videosHtml = hasVideos ? `
<section class="section" id="videos">
  <p class="section-label">Videos</p>
  <h2 class="section-heading">Watch</h2>
  <div class="videos-grid">
    ${config.videoLinks.map(v => {
      const embed = getYouTubeEmbed(v.url);
      if (!embed) return '';
      return `
    <div class="video-card">
      <div class="video-wrap">
        <iframe src="${escapeHtml(embed)}" title="${escapeHtml(v.title)}"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen loading="lazy"></iframe>
      </div>
      <p class="video-title">${escapeHtml(v.title)}</p>
    </div>`;
    }).join('')}
  </div>
</section>` : '';

  // ── Tour ────────────────────────────────────────────────────────────────────
  const tourHtml = hasTour ? `
<section class="section" id="tour">
  <p class="section-label">Live</p>
  <h2 class="section-heading">Tour Dates</h2>
  <div class="tour-list">
    ${config.tourDates.map(d => `
    <div class="tour-item">
      <div class="tour-date">
        <span class="tour-month">${escapeHtml(d.month)}</span>
        <span class="tour-day">${escapeHtml(d.day)}</span>
      </div>
      <div class="tour-info">
        <p class="tour-name">${escapeHtml(d.name)}</p>
        <p class="tour-venue">${escapeHtml(d.venue)}</p>
      </div>
      <span class="tour-badge">${escapeHtml(d.type)}</span>
      ${d.ticketUrl
        ? `<a href="${escapeHtml(d.ticketUrl)}" target="_blank" rel="noopener" class="ticket-btn">Tickets →</a>`
        : `<span class="ticket-tbd">TBA</span>`}
    </div>`).join('')}
  </div>
</section>` : '';

  // ── Gallery ─────────────────────────────────────────────────────────────────
  const galleryHtml = hasGallery ? `
<section class="section" id="gallery">
  <p class="section-label">Gallery</p>
  <h2 class="section-heading">Photos</h2>
  <div class="gallery-grid">
    ${config.galleryImages.map((img, i) => `
    <div class="gallery-item">
      <img src="${escapeHtml(img)}" alt="Photo ${i + 1}" loading="lazy"/>
      <div class="gallery-glow"></div>
    </div>`).join('')}
  </div>
</section>` : '';

  // ── Contact ─────────────────────────────────────────────────────────────────
  const contactHtml = hasContact ? `
<section class="section" id="contact">
  <p class="section-label">Business</p>
  <h2 class="section-heading">Get In Touch</h2>
  <div class="contact-grid">
    ${config.bookingEmail ? `
    <a href="mailto:${escapeHtml(config.bookingEmail)}" class="contact-card">
      <p class="ct">Booking</p>
      <p class="cv">${escapeHtml(config.bookingEmail)}</p>
    </a>` : ''}
    ${config.pressEmail ? `
    <a href="mailto:${escapeHtml(config.pressEmail)}" class="contact-card">
      <p class="ct">Press</p>
      <p class="cv">${escapeHtml(config.pressEmail)}</p>
    </a>` : ''}
    ${config.contactEmail ? `
    <a href="mailto:${escapeHtml(config.contactEmail)}" class="contact-card">
      <p class="ct">General</p>
      <p class="cv">${escapeHtml(config.contactEmail)}</p>
    </a>` : ''}
  </div>
</section>` : '';

  // ── HTML ────────────────────────────────────────────────────────────────────
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>${escapeHtml(config.name)}</title>
  <meta name="description" content="${escapeHtml(config.tagline || (config.bio ?? '').slice(0, 155))}"/>
  <meta property="og:title"       content="${escapeHtml(config.name)}"/>
  <meta property="og:description" content="${escapeHtml(config.tagline || '')}"/>
  ${hasHero ? `<meta property="og:image" content="${escapeHtml(config.heroImageUrl)}"/>` : ''}
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="${googleUrl}" rel="stylesheet"/>
  <style>
/* ═══════════════════════════════════════════════════════════
   TOKENS
═══════════════════════════════════════════════════════════ */
:root {
  --a:  ${accent};
  --a2: ${secondary};
  --bg: #060407;
  --g:  rgba(255,255,255,.04);
  --gb: rgba(255,255,255,.08);
  --gh: rgba(255,255,255,.07);
  --t:  #FAF7F5;
  --m:  rgba(250,247,245,.52);
  --d:  rgba(250,247,245,.28);
  --fh: ${font.family};
  --fb: 'Inter', system-ui, sans-serif;
  --r:  14px;
}

/* ═══════════════════════════════════════════════════════════
   RESET
═══════════════════════════════════════════════════════════ */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: var(--fb);
  background: var(--bg);
  color: var(--t);
  min-height: 100vh;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
a { text-decoration: none; color: inherit; }
img { display: block; max-width: 100%; }

/* ═══════════════════════════════════════════════════════════
   AMBIENT BACKGROUND
═══════════════════════════════════════════════════════════ */
.bg-orbs {
  position: fixed; inset: 0; z-index: 0;
  overflow: hidden; pointer-events: none;
}
.orb {
  position: absolute; border-radius: 50%;
  filter: blur(130px); will-change: transform;
}
.o1 {
  width: 65vw; height: 65vw; max-width: 700px; max-height: 700px;
  background: radial-gradient(circle, ${accent}33, transparent 70%);
  top: -15%; left: -10%;
  animation: drift1 22s ease-in-out infinite alternate;
}
.o2 {
  width: 55vw; height: 55vw; max-width: 600px; max-height: 600px;
  background: radial-gradient(circle, ${secondary}2A, transparent 70%);
  bottom: -10%; right: -10%;
  animation: drift2 28s ease-in-out infinite alternate;
}
.o3 {
  width: 40vw; height: 40vw; max-width: 450px; max-height: 450px;
  background: radial-gradient(circle, ${accent}1A, transparent 70%);
  top: 45%; left: 45%;
  animation: drift3 35s ease-in-out infinite alternate;
}
@keyframes drift1 { to { transform: translate(5vw, 4vh);  } }
@keyframes drift2 { to { transform: translate(-5vw,-4vh); } }
@keyframes drift3 { to { transform: scale(1.35);           } }

/* Grain overlay */
.bg-grain {
  position: fixed; inset: 0; z-index: 1; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  opacity: .022;
}

/* ═══════════════════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════════════════ */
.hero {
  position: relative; z-index: 10;
  min-height: 100svh;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center;
  padding: 5rem 1.5rem 4rem;
  overflow: hidden;
}
${hasHero ? `
.hero-img {
  position: absolute; inset: 0; z-index: 0;
  background: url('${escapeHtml(config.heroImageUrl)}') center / cover no-repeat;
}
.hero-img::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(
    180deg,
    rgba(6,4,7,.4) 0%,
    rgba(6,4,7,.25) 35%,
    rgba(6,4,7,.7) 72%,
    rgba(6,4,7,1) 100%
  );
}` : ''}
.hero-content {
  position: relative; z-index: 2;
  display: flex; flex-direction: column;
  align-items: center; gap: 1.25rem;
  max-width: 700px;
  animation: fadeUp .8s ease both;
}

/* Logo circle */
.logo-wrap {
  width: 88px; height: 88px; border-radius: 50%;
  border: 1.5px solid ${accent}66;
  overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  background: rgba(0,0,0,.55);
  backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
  animation: glow-pulse 3.5s ease-in-out infinite;
}
@keyframes glow-pulse {
  0%,100% { box-shadow: 0 0 28px ${accent}44; }
  50%      { box-shadow: 0 0 52px ${accent}77; }
}
.logo-wrap img { width: 100%; height: 100%; object-fit: cover; }
.logo-init {
  font-family: var(--fh);
  font-size: 2rem; font-weight: 700; line-height: 1;
  background: linear-gradient(135deg, ${accent}, ${secondary});
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Artist name */
.artist-name {
  font-family: var(--fh);
  font-size: ${font.size};
  font-weight: 700;
  line-height: .95;
  letter-spacing: ${font.spacing};
  text-transform: ${font.transform};
  background: linear-gradient(135deg, var(--t) 0%, ${accent} 48%, ${secondary} 100%);
  background-size: 200% auto;
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 4.5s ease-in-out infinite;
}
@keyframes shimmer {
  0%,100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}

/* Tagline */
.artist-tagline {
  font-size: clamp(.9rem, 2.5vw, 1.1rem);
  font-style: italic;
  font-weight: 300;
  color: var(--m);
  letter-spacing: .025em;
  max-width: 420px;
  line-height: 1.65;
}

/* Genre / location pills */
.artist-meta { display: flex; gap: .5rem; flex-wrap: wrap; justify-content: center; }
.pill {
  font-size: .62rem; font-weight: 600;
  letter-spacing: .12em; text-transform: uppercase;
  border: 1px solid ${accent}55; color: ${accent};
  padding: .25rem .9rem; border-radius: 100px;
  background: ${accent}12;
  backdrop-filter: blur(8px);
}

/* Scroll indicator */
.scroll-cue {
  position: absolute; bottom: 2rem; left: 50%;
  transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; gap: .35rem;
  z-index: 2;
  animation: bob 2.2s ease-in-out infinite;
}
@keyframes bob {
  0%,100% { transform: translateX(-50%) translateY(0); }
  50%      { transform: translateX(-50%) translateY(7px); }
}
.scroll-cue span {
  font-size: .58rem; letter-spacing: .18em; text-transform: uppercase; color: var(--d);
}
.scroll-cue svg { width: 18px; height: 18px; color: ${accent}; }

/* ═══════════════════════════════════════════════════════════
   TICKER
═══════════════════════════════════════════════════════════ */
.ticker-wrap {
  position: relative; z-index: 10;
  width: 100%; overflow: hidden;
  background: ${accent}14;
  border-top: 1px solid ${accent}30;
  border-bottom: 1px solid ${accent}30;
  padding: .7rem 0;
  animation: fadeUp .8s .1s ease both;
}
.ticker { display: flex; width: max-content; animation: tick 28s linear infinite; }
.tg {
  display: flex; align-items: center;
  gap: 1.75rem; padding-right: 1.75rem;
  white-space: nowrap; flex-shrink: 0;
}
.tg span {
  font-size: .68rem; font-weight: 700;
  letter-spacing: .16em; text-transform: uppercase;
  color: ${accent}; flex-shrink: 0;
}
.tg .ts { color: ${secondary}; }
@keyframes tick { to { transform: translateX(-50%); } }

/* ═══════════════════════════════════════════════════════════
   MAIN CONTENT
═══════════════════════════════════════════════════════════ */
.main {
  position: relative; z-index: 10;
  max-width: 820px;
  margin: 0 auto;
  padding: 0 1.5rem 5rem;
  animation: fadeUp .8s .2s ease both;
}

/* Section wrapper */
.section {
  padding: 4rem 0;
  border-bottom: 1px solid rgba(255,255,255,.055);
}
.section:last-child { border-bottom: none; }

.section-label {
  font-size: .6rem; font-weight: 700;
  letter-spacing: .2em; text-transform: uppercase;
  color: ${accent}; margin-bottom: .65rem;
}
.section-heading {
  font-family: var(--fh);
  font-size: clamp(1.75rem, 5vw, 3rem);
  font-weight: 700;
  letter-spacing: -.015em;
  line-height: 1.05;
  margin-bottom: 2rem;
}

/* ═══════════════════════════════════════════════════════════
   BIO
═══════════════════════════════════════════════════════════ */
.bio-text p {
  font-size: 1.05rem; line-height: 1.85;
  color: var(--m); font-weight: 300;
  margin-bottom: 1.25rem;
}
.bio-text p:last-child { margin-bottom: 0; }

/* ═══════════════════════════════════════════════════════════
   LINK CARDS
═══════════════════════════════════════════════════════════ */
.links { display: flex; flex-direction: column; gap: .6rem; }
.link-card {
  display: flex; align-items: center; gap: 1rem;
  padding: 1rem 1.25rem;
  background: var(--g); border: 1px solid var(--gb);
  border-radius: var(--r);
  color: var(--t);
  backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
  transition: background .2s, border-color .2s, transform .18s, box-shadow .25s;
  min-height: 52px;
}
.link-card:hover {
  background: var(--gh); border-color: ${accent}88;
  transform: translateY(-2px);
  box-shadow: 0 12px 40px ${accent}18;
}
.link-card:active { transform: translateY(0); }
.li { width: 22px; height: 22px; flex-shrink: 0; color: ${accent}; display: flex; align-items: center; }
.li svg { width: 100%; height: 100%; }
.ll { flex: 1; font-size: .95rem; font-weight: 500; letter-spacing: .01em; }
.la { width: 18px; height: 18px; flex-shrink: 0; color: var(--d); transition: color .2s, transform .18s; }
.la svg { width: 100%; height: 100%; }
.link-card:hover .la { color: ${accent}; transform: translateX(3px); }

/* ═══════════════════════════════════════════════════════════
   ALBUMS
═══════════════════════════════════════════════════════════ */
.albums-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1.1rem;
}
.album-card {
  display: flex; flex-direction: column;
  border-radius: var(--r); overflow: hidden;
  background: var(--g); border: 1px solid var(--gb);
  color: var(--t);
  transition: transform .2s, box-shadow .2s, border-color .2s;
}
.album-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 50px ${accent}1F;
  border-color: ${accent}66;
}
.album-art {
  position: relative; aspect-ratio: 1;
  background: #141014; overflow: hidden;
}
.album-art img { width: 100%; height: 100%; object-fit: cover; transition: transform .35s; }
.album-card:hover .album-art img { transform: scale(1.06); }
.album-placeholder {
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, ${accent}20, ${secondary}12);
}
.album-placeholder span {
  font-family: var(--fh);
  font-size: 3rem; font-weight: 700;
  color: ${accent}77;
}
.album-overlay {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  background: rgba(0,0,0,.38);
  opacity: 0; transition: opacity .22s;
}
.album-card:hover .album-overlay { opacity: 1; }
.play-btn {
  width: 42px; height: 42px; border-radius: 50%;
  background: ${accent};
  display: flex; align-items: center; justify-content: center;
  font-size: .95rem;
  box-shadow: 0 4px 22px ${accent}88;
  color: #fff;
  padding-left: 3px;
}
.album-info { padding: .8rem .95rem; }
.album-title { font-weight: 600; font-size: .88rem; line-height: 1.3; }
.album-year  { font-size: .72rem; color: var(--d); margin-top: .18rem; }

/* ═══════════════════════════════════════════════════════════
   VIDEOS
═══════════════════════════════════════════════════════════ */
.videos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.25rem;
}
.video-card {
  border-radius: var(--r); overflow: hidden;
  background: var(--g); border: 1px solid var(--gb);
}
.video-wrap {
  position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;
}
.video-wrap iframe {
  position: absolute; inset: 0; width: 100%; height: 100%; border: 0;
}
.video-title {
  padding: .75rem 1rem;
  font-size: .82rem; font-weight: 500; color: var(--m);
}

/* ═══════════════════════════════════════════════════════════
   TOUR DATES
═══════════════════════════════════════════════════════════ */
.tour-list { display: flex; flex-direction: column; gap: .7rem; }
.tour-item {
  display: grid;
  grid-template-columns: 3.5rem 1fr auto auto;
  align-items: center; gap: 1.25rem;
  padding: 1rem 1.2rem;
  background: var(--g); border: 1px solid var(--gb);
  border-radius: var(--r);
  backdrop-filter: blur(12px);
  transition: border-color .2s, transform .18s;
}
.tour-item:hover { border-color: ${accent}55; transform: translateX(3px); }
.tour-date { display: flex; flex-direction: column; align-items: center; text-align: center; }
.tour-month {
  font-size: .58rem; font-weight: 700;
  letter-spacing: .12em; text-transform: uppercase;
  color: ${accent};
}
.tour-day {
  font-family: var(--fh);
  font-size: 1.9rem; font-weight: 700;
  color: var(--t); line-height: 1;
}
.tour-name  { font-weight: 600; font-size: .93rem; }
.tour-venue { font-size: .78rem; color: var(--m); margin-top: .12rem; }
.tour-badge {
  font-size: .6rem; font-weight: 700;
  letter-spacing: .1em; text-transform: uppercase;
  color: ${accent}; border: 1px solid ${accent}44;
  padding: .22rem .65rem; border-radius: 100px;
  white-space: nowrap;
}
.ticket-btn {
  font-size: .78rem; font-weight: 700;
  letter-spacing: .04em;
  padding: .5rem 1.1rem; min-height: 36px;
  border-radius: 8px;
  background: ${accent}; color: #000;
  white-space: nowrap;
  transition: opacity .2s, transform .18s;
  display: flex; align-items: center;
}
.ticket-btn:hover { opacity: .85; transform: translateY(-1px); }
.ticket-tbd { font-size: .75rem; color: var(--d); white-space: nowrap; }
@media (max-width: 520px) {
  .tour-item { grid-template-columns: 3rem 1fr; grid-template-rows: auto auto; }
  .tour-badge { display: none; }
  .ticket-btn, .ticket-tbd { grid-column: 2; }
}

/* ═══════════════════════════════════════════════════════════
   GALLERY
═══════════════════════════════════════════════════════════ */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: .7rem;
}
.gallery-item {
  position: relative; aspect-ratio: 1;
  border-radius: 12px; overflow: hidden; cursor: pointer;
}
.gallery-item img {
  width: 100%; height: 100%; object-fit: cover;
  transition: transform .4s ease;
}
.gallery-glow {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, ${accent}40, ${secondary}22);
  opacity: 0; transition: opacity .3s;
}
.gallery-item:hover img { transform: scale(1.08); }
.gallery-item:hover .gallery-glow { opacity: 1; }

/* ═══════════════════════════════════════════════════════════
   CONTACT
═══════════════════════════════════════════════════════════ */
.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 1rem;
}
.contact-card {
  padding: 1.5rem;
  background: var(--g); border: 1px solid var(--gb);
  border-radius: var(--r);
  display: flex; flex-direction: column; gap: .4rem;
  color: var(--t);
  transition: border-color .2s, transform .18s;
}
.contact-card:hover { border-color: ${accent}66; transform: translateY(-2px); }
.ct {
  font-size: .6rem; font-weight: 700;
  letter-spacing: .16em; text-transform: uppercase;
  color: ${accent};
}
.cv { font-size: .9rem; font-weight: 500; word-break: break-all; }

/* ═══════════════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════════════ */
.site-footer {
  position: relative; z-index: 10;
  padding: 2.5rem 1.5rem;
  text-align: center;
  border-top: 1px solid rgba(255,255,255,.055);
}
.footer-name {
  font-family: var(--fh);
  font-size: 1rem; font-weight: 600;
  color: var(--m); margin-bottom: .45rem;
  letter-spacing: .04em;
}
.footer-link {
  font-size: .62rem; letter-spacing: .13em; text-transform: uppercase;
  color: ${accent}66;
  transition: color .2s;
}
.footer-link:hover { color: ${accent}; }

/* ═══════════════════════════════════════════════════════════
   ENTRANCE
═══════════════════════════════════════════════════════════ */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: translateY(0); }
}
  </style>
</head>
<body>

<div class="bg-orbs" aria-hidden="true">
  <div class="orb o1"></div>
  <div class="orb o2"></div>
  <div class="orb o3"></div>
</div>
<div class="bg-grain" aria-hidden="true"></div>

<!-- HERO -->
<section class="hero">
  ${hasHero ? '<div class="hero-img" aria-hidden="true"></div>' : ''}
  <div class="hero-content">
    <div class="logo-wrap">
      ${config.logoUrl
        ? `<img src="${escapeHtml(config.logoUrl)}" alt="${escapeHtml(config.name)} logo"/>`
        : `<span class="logo-init">${escapeHtml(initial)}</span>`}
    </div>
    <h1 class="artist-name">${escapeHtml(config.name)}</h1>
    ${config.tagline ? `<p class="artist-tagline">${escapeHtml(config.tagline)}</p>` : ''}
    <div class="artist-meta">
      ${config.genre    ? `<span class="pill">${escapeHtml(config.genre)}</span>`    : ''}
      ${config.location ? `<span class="pill">${escapeHtml(config.location)}</span>` : ''}
    </div>
  </div>
  <div class="scroll-cue" aria-hidden="true">
    <span>Scroll</span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 5v14M5 12l7 7 7-7"/>
    </svg>
  </div>
</section>

${tickerHtml}

<!-- MAIN -->
<div class="main">
  ${linksHtml}
  ${bioHtml}
  ${albumsHtml}
  ${videosHtml}
  ${tourHtml}
  ${galleryHtml}
  ${contactHtml}
</div>

<footer class="site-footer">
  <p class="footer-name">${escapeHtml(config.name)}</p>
  <a href="https://linkstage.app" target="_blank" rel="noopener" class="footer-link">Powered by LinkStage</a>
</footer>

</body>
</html>`;
}
