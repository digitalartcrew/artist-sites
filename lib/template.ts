import type { SiteConfig, ArtistLink } from './types';

function escapeHtml(str: string): string {
  return (str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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
  website: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>`,
  email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
  threads: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 013.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.583-1.288-.878-2.301-.885-1.027 0-1.97.41-2.577 1.126l-1.601-1.4c.853-1.01 2.17-1.62 3.786-1.62 3.552 0 5.561 2.235 5.704 6.302z"/></svg>`,
  custom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>`,
};

function getPlatformIcon(platform: string): string {
  return PLATFORM_ICONS[platform] ?? PLATFORM_ICONS.custom;
}

function renderLinks(links: ArtistLink[], accent: string): string {
  if (!links.length) return '<div class="no-links">No links added yet.</div>';
  return links.map(link => `
    <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="link-card">
      <span class="link-icon">${getPlatformIcon(link.platform)}</span>
      <span class="link-label">${escapeHtml(link.label)}</span>
      <span class="link-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></span>
    </a>`).join('');
}

export function generateSiteHtml(config: SiteConfig): string {
  const headingFont = config.fontChoice === 'bebas' ? 'Bebas+Neue' : 'Oswald';
  const headingFontFamily = config.fontChoice === 'bebas' ? "'Bebas Neue'" : "'Oswald'";
  const accent = config.accentColor || '#C41E3A';
  const links = config.links ?? [];
  const hasHero = !!config.heroImageUrl;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>${escapeHtml(config.name)}</title>
  <meta name="description" content="${escapeHtml(config.tagline || (config.bio ?? '').slice(0, 160))}"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=${headingFont}:wght@400;700;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
  <style>
    :root {
      --accent: ${accent};
      --bg: #050505;
      --card: rgba(255,255,255,0.06);
      --card-border: rgba(255,255,255,0.1);
      --card-hover: rgba(255,255,255,0.11);
      --text: #ffffff;
      --muted: rgba(255,255,255,0.55);
      --font-head: ${headingFontFamily}, sans-serif;
      --font-body: 'Inter', system-ui, sans-serif;
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      font-family: var(--font-body);
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }

    /* Background */
    .bg-layer {
      position: fixed; inset: 0; z-index: 0;
      ${hasHero
        ? `background: url('${escapeHtml(config.heroImageUrl)}') center/cover no-repeat;`
        : `background: radial-gradient(ellipse 80% 60% at 50% -10%, ${accent}33 0%, transparent 70%), var(--bg);`}
    }
    ${hasHero ? `.bg-overlay { position: fixed; inset: 0; z-index: 1; background: rgba(0,0,0,.75); backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px); }` : ''}
    body::after {
      content: '';
      position: fixed; inset: 0; z-index: 2;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
      opacity: 0.032; pointer-events: none;
    }

    /* Layout */
    .page {
      position: relative; z-index: 3;
      min-height: 100vh;
      display: flex; flex-direction: column; align-items: center;
      padding: clamp(3rem, 8vw, 5rem) clamp(1rem, 5vw, 2rem) 3rem;
    }

    /* Profile */
    .profile {
      display: flex; flex-direction: column; align-items: center; gap: .75rem;
      margin-bottom: 2.5rem; text-align: center;
    }
    .logo-wrap {
      width: 96px; height: 96px; border-radius: 50%;
      border: 2px solid ${accent};
      box-shadow: 0 0 28px ${accent}55;
      overflow: hidden;
      display: flex; align-items: center; justify-content: center;
      background: rgba(0,0,0,.5); flex-shrink: 0;
    }
    .logo-wrap img { width: 100%; height: 100%; object-fit: cover; }
    .logo-initial {
      font-family: var(--font-head); font-size: 2.4rem; font-weight: 900;
      color: ${accent}; line-height: 1;
    }
    .artist-name {
      font-family: var(--font-head);
      font-size: clamp(2rem, 7vw, 3.5rem);
      font-weight: 900; line-height: 1;
      letter-spacing: -.01em; text-transform: uppercase;
    }
    .artist-tagline {
      font-size: clamp(.85rem, 2vw, 1rem);
      color: var(--muted); max-width: 340px; line-height: 1.5;
    }
    .artist-meta { display: flex; gap: .5rem; flex-wrap: wrap; justify-content: center; }
    .meta-pill {
      font-size: .7rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase;
      border: 1px solid ${accent}66; color: ${accent};
      padding: .2rem .75rem; border-radius: 100px;
    }

    /* Link cards */
    .links { width: 100%; max-width: 480px; display: flex; flex-direction: column; gap: .75rem; }
    .link-card {
      display: flex; align-items: center; gap: 1rem;
      padding: 1rem 1.25rem;
      background: var(--card); border: 1px solid var(--card-border);
      border-radius: 14px;
      text-decoration: none; color: var(--text);
      backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
      transition: background .2s, border-color .2s, transform .18s, box-shadow .2s;
    }
    .link-card:hover {
      background: var(--card-hover); border-color: ${accent}88;
      transform: translateY(-2px); box-shadow: 0 8px 32px ${accent}22;
    }
    .link-card:active { transform: translateY(0); }
    .link-icon { width: 22px; height: 22px; flex-shrink: 0; color: ${accent}; display: flex; align-items: center; }
    .link-icon svg { width: 100%; height: 100%; }
    .link-label { flex: 1; font-size: .95rem; font-weight: 600; letter-spacing: .01em; }
    .link-arrow { width: 18px; height: 18px; flex-shrink: 0; color: var(--muted); transition: color .2s, transform .18s; }
    .link-arrow svg { width: 100%; height: 100%; }
    .link-card:hover .link-arrow { color: ${accent}; transform: translateX(3px); }
    .no-links {
      width: 100%; max-width: 480px; text-align: center; padding: 2rem;
      color: var(--muted); font-size: .9rem;
      border: 1px dashed rgba(255,255,255,.15); border-radius: 14px;
    }

    /* Footer */
    .footer { margin-top: 3rem; font-size: .72rem; color: rgba(255,255,255,.25); letter-spacing: .06em; }
    .footer a { color: ${accent}88; text-decoration: none; transition: color .2s; }
    .footer a:hover { color: ${accent}; }

    /* Entrance */
    @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .profile { animation: fadeUp .6s ease both; }
    .links   { animation: fadeUp .6s .12s ease both; }
    .footer  { animation: fadeUp .6s .24s ease both; }
  </style>
</head>
<body>

<div class="bg-layer"></div>
${hasHero ? '<div class="bg-overlay"></div>' : ''}

<div class="page">
  <div class="profile">
    <div class="logo-wrap">
      ${config.logoUrl
        ? `<img src="${escapeHtml(config.logoUrl)}" alt="${escapeHtml(config.name)}"/>`
        : `<span class="logo-initial">${escapeHtml((config.name ?? '?').charAt(0))}</span>`}
    </div>
    <h1 class="artist-name">${escapeHtml(config.name)}</h1>
    ${config.tagline ? `<p class="artist-tagline">${escapeHtml(config.tagline)}</p>` : ''}
    <div class="artist-meta">
      ${config.genre ? `<span class="meta-pill">${escapeHtml(config.genre)}</span>` : ''}
      ${config.location ? `<span class="meta-pill">${escapeHtml(config.location)}</span>` : ''}
    </div>
  </div>

  <div class="links">
    ${renderLinks(links, accent)}
  </div>

  <footer class="footer">
    <a href="https://linkstage.app" target="_blank" rel="noopener">Powered by Link Stage</a>
  </footer>
</div>

</body>
</html>`;
}
