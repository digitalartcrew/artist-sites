import type { SiteConfig, TourDate, CustomSection } from './types';

function escapeHtml(str: string): string {
  return (str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderTourDates(dates: TourDate[]): string {
  if (!dates.length) {
    return `<p class="no-events">More dates dropping soon — follow for updates.</p>`;
  }
  return dates.map(d => `
    <div class="event-card reveal">
      <div class="event-date">
        <span class="event-month">${escapeHtml(d.month)}</span>
        <span class="event-day">${escapeHtml(d.day)}</span>
        <span class="event-year">${escapeHtml(d.year)}</span>
      </div>
      <div class="event-info">
        <div class="event-type">${escapeHtml(d.type)}</div>
        <div class="event-name">${escapeHtml(d.name)}</div>
        <div class="event-venue">${escapeHtml(d.venue)}</div>
      </div>
      ${d.ticketUrl ? `<a href="${escapeHtml(d.ticketUrl)}" target="_blank" rel="noopener" class="btn-ticket">Get Tickets</a>` : ''}
    </div>`).join('');
}

function renderCustomSections(sections: CustomSection[]): string {
  if (!sections.length) return '';
  return sections.map(s => `
    <section class="section custom-section">
      <div class="container">
        <div class="custom-inner reveal">
          ${s.imageUrl ? `<img src="${escapeHtml(s.imageUrl)}" alt="${escapeHtml(s.heading)}" class="custom-img" loading="lazy"/>` : ''}
          <div class="custom-text">
            ${s.heading ? `<h2 class="section-title">${escapeHtml(s.heading)}</h2>` : ''}
            ${s.body ? `<p class="custom-body">${escapeHtml(s.body).replace(/\n/g, '<br/>')}</p>` : ''}
          </div>
        </div>
      </div>
    </section>`).join('');
}

function renderVideos(videos: SiteConfig['videoLinks']): string {
  if (!videos.length) return '';
  return videos.map(v => {
    const ytId = extractYoutubeId(v.url);
    return `
    <div class="video-card reveal">
      <div class="video-thumb" onclick="openVideo('${escapeHtml(v.url)}')">
        ${ytId
          ? `<img src="https://img.youtube.com/vi/${ytId}/hqdefault.jpg" alt="${escapeHtml(v.title)}" loading="lazy"/>`
          : `<div class="video-placeholder"></div>`}
        <div class="video-play">▶</div>
      </div>
      <div class="video-title">${escapeHtml(v.title)}</div>
    </div>`;
  }).join('');
}

function extractYoutubeId(url: string): string {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
  return match ? match[1] : '';
}

function renderGallery(images: string[]): string {
  return images.map((src, i) => `
    <div class="gallery-item${i === 0 ? ' gallery-featured' : ''} reveal" onclick="openLightbox('${escapeHtml(src)}')">
      <img src="${escapeHtml(src)}" alt="Gallery ${i + 1}" loading="lazy"/>
    </div>`).join('');
}

function renderMusicSection(config: SiteConfig): string {
  if (config.itunesArtistId) {
    return `
      <div id="music-filters" class="filters">
        <button class="filter-btn active" onclick="filterTracks('all',this)">All</button>
        <button class="filter-btn" onclick="filterTracks('single',this)">Singles</button>
        <button class="filter-btn" onclick="filterTracks('album',this)">Albums</button>
      </div>
      <div id="music-grid" class="music-grid"></div>
      <div id="music-loading" class="loading-dots">
        <span></span><span></span><span></span>
      </div>`;
  }
  if (!config.staticAlbums.length) return '<p style="color:var(--muted)">Music coming soon.</p>';
  return config.staticAlbums.map(a => `
    <div class="album-card reveal">
      ${a.artworkUrl ? `<img src="${escapeHtml(a.artworkUrl)}" alt="${escapeHtml(a.title)}" class="album-art"/>` : ''}
      <div class="album-info">
        <div class="album-title">${escapeHtml(a.title)}</div>
        <div class="album-meta">${escapeHtml(a.year)}</div>
        ${a.url ? `<a href="${escapeHtml(a.url)}" target="_blank" rel="noopener" class="btn-primary btn-sm">Listen</a>` : ''}
      </div>
    </div>`).join('');
}

export function generateSiteHtml(config: SiteConfig): string {
  const headingFont = config.fontChoice === 'bebas' ? 'Bebas+Neue' : 'Oswald';
  const headingFontFamily = config.fontChoice === 'bebas' ? "'Bebas Neue'" : "'Oswald'";
  const ticker = (config.tickerItems.length ? config.tickerItems : [config.name, config.genre, config.location])
    .map(t => escapeHtml(t)).join(' &nbsp;·&nbsp; ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>${escapeHtml(config.name)}</title>
  <meta name="description" content="${escapeHtml(config.tagline || config.bio.slice(0, 160))}"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=${headingFont}:wght@400;700;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
  <style>
    :root {
      --primary:   ${config.accentColor || '#C41E3A'};
      --secondary: ${config.secondaryColor || config.accentColor || '#C41E3A'};
      --black:  #050505;
      --dark:   #0D0D0D;
      --card:   #111111;
      --border: #1E1E1E;
      --text:   #FFFFFF;
      --muted:  #777777;
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      font-family: 'Inter', sans-serif;
      background: var(--black);
      color: var(--text);
      overflow-x: hidden;
    }
    body::before {
      content: '';
      position: fixed; inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
      opacity: 0.028;
      pointer-events: none;
      z-index: 9999;
    }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--black); }
    ::-webkit-scrollbar-thumb { background: var(--primary); border-radius: 2px; }

    /* ── NAV ── */
    nav {
      position: fixed; top: 0; left: 0; right: 0;
      z-index: 100;
      padding: 0 clamp(1.2rem, 4vw, 2.5rem);
      height: 64px;
      display: flex; align-items: center; justify-content: space-between;
      transition: background .3s, backdrop-filter .3s;
    }
    nav.scrolled {
      background: rgba(5,5,5,.85);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
    }
    .nav-logo {
      font-family: ${headingFontFamily}, sans-serif;
      font-size: 1.35rem;
      font-weight: 700;
      letter-spacing: .08em;
      color: var(--text);
      text-decoration: none;
    }
    .nav-logo img { height: 36px; width: auto; object-fit: contain; }
    .nav-links { display: flex; gap: 2rem; list-style: none; }
    .nav-links a {
      color: rgba(255,255,255,.7);
      text-decoration: none;
      font-size: .85rem;
      font-weight: 500;
      letter-spacing: .05em;
      text-transform: uppercase;
      transition: color .25s;
    }
    .nav-links a:hover { color: var(--primary); }
    .nav-cta {
      background: var(--primary);
      color: #fff !important;
      padding: .4rem 1.1rem;
      border-radius: 6px;
      font-size: .8rem !important;
      font-weight: 700 !important;
    }
    .hamburger {
      display: none;
      flex-direction: column; gap: 5px; cursor: pointer; padding: 4px;
    }
    .hamburger span { display: block; width: 24px; height: 2px; background: var(--text); transition: .3s; }
    .mobile-nav {
      display: none;
      position: fixed; inset: 0;
      background: rgba(5,5,5,.97);
      backdrop-filter: blur(16px);
      z-index: 99;
      flex-direction: column; align-items: center; justify-content: center; gap: 2rem;
    }
    .mobile-nav.open { display: flex; }
    .mobile-nav a {
      font-family: ${headingFontFamily}, sans-serif;
      font-size: 2.2rem; font-weight: 700;
      color: var(--text); text-decoration: none; letter-spacing: .08em; text-transform: uppercase;
      transition: color .25s;
    }
    .mobile-nav a:hover { color: var(--primary); }
    .mobile-close {
      position: absolute; top: 1.5rem; right: 1.5rem;
      background: none; border: none; color: var(--text); font-size: 1.8rem; cursor: pointer;
    }
    @media (max-width: 768px) {
      .nav-links { display: none; }
      .hamburger { display: flex; }
    }

    /* ── HERO ── */
    #hero {
      min-height: 100vh;
      display: flex; align-items: center;
      position: relative; overflow: hidden;
      padding: clamp(6rem, 12vw, 10rem) clamp(1.2rem, 4vw, 2.5rem) clamp(4rem, 8vw, 6rem);
    }
    .hero-bg {
      position: absolute; inset: 0;
      background-size: cover; background-position: center;
      filter: brightness(.35) saturate(1.1);
    }
    .hero-gradient {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(5,5,5,.8) 40%, transparent 100%);
    }
    .hero-accent {
      position: absolute; left: 0; top: 20%; bottom: 20%;
      width: 4px; background: var(--primary);
      box-shadow: 0 0 24px var(--primary);
    }
    .hero-content { position: relative; max-width: 700px; }
    .hero-label {
      font-size: .75rem; font-weight: 700; letter-spacing: .2em;
      text-transform: uppercase; color: var(--primary);
      margin-bottom: .75rem;
    }
    .hero-name {
      font-family: ${headingFontFamily}, sans-serif;
      font-size: clamp(3.5rem, 10vw, 8rem);
      font-weight: 900;
      line-height: .92;
      letter-spacing: -.01em;
      text-transform: uppercase;
      margin-bottom: 1.25rem;
    }
    .hero-name span { color: var(--primary); -webkit-text-stroke: 2px var(--primary); color: transparent; }
    .hero-tagline {
      font-size: clamp(.95rem, 2vw, 1.15rem);
      color: rgba(255,255,255,.7);
      max-width: 480px;
      line-height: 1.65;
      margin-bottom: 2rem;
    }
    .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
    .btn-primary {
      display: inline-flex; align-items: center; gap: .4rem;
      background: var(--primary); color: #fff;
      padding: .65rem 1.6rem; border-radius: 6px;
      font-size: .9rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase;
      text-decoration: none; transition: opacity .25s, transform .2s;
    }
    .btn-primary:hover { opacity: .85; transform: translateY(-1px); }
    .btn-outline {
      display: inline-flex; align-items: center; gap: .4rem;
      background: transparent; color: var(--text);
      padding: .63rem 1.6rem; border-radius: 6px;
      border: 1.5px solid rgba(255,255,255,.25);
      font-size: .9rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase;
      text-decoration: none; transition: border-color .25s, transform .2s;
    }
    .btn-outline:hover { border-color: var(--primary); transform: translateY(-1px); }
    .btn-sm { padding: .4rem 1rem; font-size: .8rem; }
    .scroll-hint {
      position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center; gap: .4rem;
      color: rgba(255,255,255,.3); font-size: .7rem; letter-spacing: .1em; text-transform: uppercase;
    }
    .scroll-arrow {
      width: 18px; height: 18px; border-right: 2px solid rgba(255,255,255,.3);
      border-bottom: 2px solid rgba(255,255,255,.3);
      transform: rotate(45deg);
      animation: bounce 1.6s infinite;
    }
    @keyframes bounce { 0%,100%{transform:rotate(45deg) translateY(0)} 50%{transform:rotate(45deg) translateY(5px)} }

    /* ── TICKER ── */
    .ticker-wrap {
      background: var(--primary);
      padding: .7rem 0; overflow: hidden; white-space: nowrap;
    }
    .ticker-inner {
      display: inline-flex; animation: ticker 28s linear infinite;
      font-family: ${headingFontFamily}, sans-serif;
      font-size: 1rem; font-weight: 700; letter-spacing: .15em; text-transform: uppercase;
      color: rgba(255,255,255,.9);
    }
    .ticker-inner span { padding: 0 2.5rem; }
    @keyframes ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }

    /* ── SECTIONS ── */
    .section { padding: clamp(4rem, 10vw, 8rem) 0; }
    .section-alt { background: var(--dark); }
    .container { max-width: 1280px; margin: 0 auto; padding: 0 clamp(1.2rem, 4vw, 2.5rem); }
    .section-label {
      font-size: .72rem; font-weight: 700; letter-spacing: .2em;
      text-transform: uppercase; color: var(--primary); margin-bottom: .5rem;
    }
    .section-title {
      font-family: ${headingFontFamily}, sans-serif;
      font-size: clamp(2.2rem, 6vw, 4.5rem);
      font-weight: 900; line-height: 1; text-transform: uppercase; margin-bottom: 1.5rem;
    }
    .divider {
      width: 48px; height: 4px; background: var(--primary);
      margin-bottom: 1.5rem; border-radius: 2px;
    }

    /* ── ABOUT ── */
    .about-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem, 5vw, 5rem); align-items: center;
    }
    .about-text p { color: rgba(255,255,255,.72); line-height: 1.85; margin-bottom: 1rem; font-size: .97rem; }
    .about-img-wrap { position: relative; }
    .about-img-wrap img { width: 100%; border-radius: 4px; aspect-ratio: 4/5; object-fit: cover; }
    @media (max-width: 820px) { .about-grid { grid-template-columns: 1fr; } }

    /* ── MUSIC ── */
    .filters { display: flex; gap: .5rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
    .filter-btn {
      background: var(--card); border: 1.5px solid var(--border);
      color: var(--muted); padding: .4rem 1.1rem; border-radius: 20px;
      font-size: .8rem; font-weight: 600; cursor: pointer; transition: .25s;
    }
    .filter-btn.active, .filter-btn:hover { border-color: var(--primary); color: var(--text); }
    .music-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px,1fr)); gap: 1rem; }
    .track-card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 8px; overflow: hidden; transition: border-color .25s, transform .25s;
    }
    .track-card:hover { border-color: var(--primary); transform: translateY(-2px); }
    .track-art { position: relative; aspect-ratio: 1; }
    .track-art img { width: 100%; height: 100%; object-fit: cover; }
    .track-play {
      position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
      background: rgba(0,0,0,.4); opacity: 0; transition: opacity .25s; cursor: pointer;
      font-size: 2rem; color: var(--primary);
    }
    .track-card:hover .track-play { opacity: 1; }
    .track-play.playing { opacity: 1; }
    .track-info { padding: .85rem; }
    .track-name { font-size: .88rem; font-weight: 700; margin-bottom: .2rem; }
    .track-meta { font-size: .75rem; color: var(--muted); margin-bottom: .6rem; }
    .track-progress { height: 3px; background: var(--border); border-radius: 2px; margin-bottom: .6rem; overflow: hidden; }
    .track-progress-fill { height: 100%; width: 0; background: var(--primary); border-radius: 2px; transition: width .5s linear; }
    .track-buy { font-size: .72rem; color: var(--primary); text-decoration: none; font-weight: 600; }
    .loading-dots { display: flex; gap: .4rem; justify-content: center; padding: 2rem; }
    .loading-dots span {
      width: 8px; height: 8px; border-radius: 50%; background: var(--primary);
      animation: dots 1.2s infinite;
    }
    .loading-dots span:nth-child(2) { animation-delay: .2s; }
    .loading-dots span:nth-child(3) { animation-delay: .4s; }
    @keyframes dots { 0%,80%,100%{transform:scale(0)} 40%{transform:scale(1)} }

    /* ── ALBUM CARDS (static) ── */
    .album-card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 8px; overflow: hidden; display: flex; gap: 1rem; padding: 1rem;
      transition: border-color .25s;
    }
    .album-card:hover { border-color: var(--primary); }
    .album-art { width: 90px; height: 90px; object-fit: cover; border-radius: 4px; flex-shrink: 0; }
    .album-info { display: flex; flex-direction: column; gap: .4rem; }
    .album-title { font-weight: 700; font-size: .9rem; }
    .album-meta { font-size: .8rem; color: var(--muted); }

    /* ── GALLERY ── */
    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: .75rem;
    }
    .gallery-featured { grid-column: span 2; }
    .gallery-item { overflow: hidden; border-radius: 4px; cursor: zoom-in; }
    .gallery-item img { width: 100%; height: 100%; object-fit: cover; aspect-ratio: 3/4; transition: transform .4s, filter .4s; }
    .gallery-featured img { aspect-ratio: 16/10; }
    .gallery-item:hover img { transform: scale(1.04); filter: brightness(1.1); }
    @media (max-width: 640px) { .gallery-grid { grid-template-columns: 1fr 1fr; } .gallery-featured { grid-column: span 2; } }

    /* ── VIDEOS ── */
    .video-grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(280px,1fr)); gap: 1.2rem; }
    .video-card { cursor: pointer; }
    .video-thumb {
      position: relative; aspect-ratio: 16/9; border-radius: 8px; overflow: hidden;
      background: var(--card); border: 1px solid var(--border); transition: border-color .25s;
    }
    .video-card:hover .video-thumb { border-color: var(--primary); }
    .video-thumb img { width: 100%; height: 100%; object-fit: cover; }
    .video-placeholder { width: 100%; height: 100%; background: var(--card); }
    .video-play {
      position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
      background: rgba(0,0,0,.35); font-size: 2.5rem; color: var(--primary);
      transition: background .25s;
    }
    .video-card:hover .video-play { background: rgba(0,0,0,.55); }
    .video-title { margin-top: .6rem; font-size: .88rem; font-weight: 600; }

    /* ── EVENTS ── */
    .events-list { display: flex; flex-direction: column; gap: .75rem; }
    .event-card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 8px; padding: 1.2rem 1.5rem;
      display: flex; align-items: center; gap: 1.5rem;
      transition: border-color .25s;
    }
    .event-card:hover { border-color: var(--primary); }
    .event-date {
      display: flex; flex-direction: column; align-items: center;
      min-width: 52px; text-align: center;
    }
    .event-month { font-size: .7rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--primary); }
    .event-day { font-family: ${headingFontFamily}, sans-serif; font-size: 2rem; font-weight: 900; line-height: 1; }
    .event-year { font-size: .7rem; color: var(--muted); }
    .event-info { flex: 1; }
    .event-type { font-size: .68rem; font-weight: 700; letter-spacing: .15em; text-transform: uppercase; color: var(--primary); margin-bottom: .2rem; }
    .event-name { font-weight: 700; font-size: .95rem; }
    .event-venue { font-size: .82rem; color: var(--muted); margin-top: .15rem; }
    .btn-ticket {
      background: transparent; border: 1.5px solid var(--primary); color: var(--primary);
      padding: .4rem 1rem; border-radius: 6px; font-size: .78rem; font-weight: 700;
      text-decoration: none; white-space: nowrap; transition: background .25s, color .25s;
    }
    .btn-ticket:hover { background: var(--primary); color: #fff; }
    .no-events { color: var(--muted); font-size: .9rem; padding: 1rem 0; }

    /* ── CUSTOM SECTIONS ── */
    .custom-inner {
      display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem,5vw,5rem); align-items: center;
    }
    .custom-img { width: 100%; border-radius: 8px; aspect-ratio: 4/3; object-fit: cover; }
    .custom-body { color: rgba(255,255,255,.72); line-height: 1.85; font-size: .97rem; }
    @media (max-width: 820px) { .custom-inner { grid-template-columns: 1fr; } }

    /* ── CONNECT / FOOTER ── */
    #connect {
      background: var(--primary);
      padding: clamp(3rem, 8vw, 6rem) 0;
      text-align: center;
    }
    #connect .section-title { color: #fff; }
    .connect-sub { color: rgba(255,255,255,.8); font-size: 1rem; margin-bottom: 2rem; }
    .connect-form { display: flex; gap: .75rem; justify-content: center; flex-wrap: wrap; }
    .connect-form input {
      background: rgba(255,255,255,.15); border: 1.5px solid rgba(255,255,255,.3);
      color: #fff; padding: .7rem 1.2rem; border-radius: 6px; font-size: .9rem;
      min-width: 260px; outline: none;
    }
    .connect-form input::placeholder { color: rgba(255,255,255,.55); }
    .connect-form input:focus { border-color: rgba(255,255,255,.7); }
    .connect-form button {
      background: #fff; color: var(--primary);
      border: none; padding: .7rem 1.6rem; border-radius: 6px;
      font-size: .9rem; font-weight: 700; cursor: pointer; transition: opacity .25s;
    }
    .connect-form button:hover { opacity: .88; }
    footer {
      background: var(--black);
      padding: clamp(2.5rem, 6vw, 4.5rem) 0 clamp(1.5rem, 3vw, 2.5rem);
      border-top: 1px solid var(--border);
    }
    .footer-grid {
      display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 2rem;
      margin-bottom: 2.5rem;
    }
    .footer-brand { max-width: 280px; }
    .footer-logo {
      font-family: ${headingFontFamily}, sans-serif;
      font-size: 1.4rem; font-weight: 700; color: var(--text); letter-spacing: .1em;
      text-transform: uppercase; margin-bottom: .75rem;
    }
    .footer-tagline { font-size: .83rem; color: var(--muted); line-height: 1.65; }
    .footer-socials { display: flex; gap: .75rem; margin-top: 1rem; }
    .footer-socials a {
      color: var(--muted); font-size: .8rem; text-decoration: none; transition: color .25s;
      border: 1px solid var(--border); padding: .35rem .7rem; border-radius: 4px;
      font-weight: 600; letter-spacing: .04em;
    }
    .footer-socials a:hover { color: var(--primary); border-color: var(--primary); }
    .footer-col h4 {
      font-size: .72rem; font-weight: 700; letter-spacing: .15em;
      text-transform: uppercase; color: var(--muted); margin-bottom: .85rem;
    }
    .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: .4rem; }
    .footer-col ul a { color: rgba(255,255,255,.6); font-size: .85rem; text-decoration: none; transition: color .25s; }
    .footer-col ul a:hover { color: var(--primary); }
    .footer-bottom {
      border-top: 1px solid var(--border); padding-top: 1.5rem;
      display: flex; align-items: center; justify-content: space-between;
      font-size: .78rem; color: var(--muted); flex-wrap: wrap; gap: .5rem;
    }
    @media (max-width: 768px) {
      .footer-grid { grid-template-columns: 1fr 1fr; }
      .footer-brand { grid-column: span 2; }
    }

    /* ── REVEAL ANIMATIONS ── */
    .reveal, .reveal-left {
      opacity: 0; transform: translateY(28px); transition: opacity .65s, transform .65s cubic-bezier(.4,0,.2,1);
    }
    .reveal-left { transform: translateX(-28px); }
    .reveal.visible, .reveal-left.visible { opacity: 1; transform: none; }
    .reveal-delay-1 { transition-delay: .1s; }
    .reveal-delay-2 { transition-delay: .2s; }
    .reveal-delay-3 { transition-delay: .3s; }

    /* ── LIGHTBOX ── */
    .lightbox {
      display: none; position: fixed; inset: 0; z-index: 200;
      background: rgba(0,0,0,.92); align-items: center; justify-content: center;
    }
    .lightbox.open { display: flex; }
    .lightbox img { max-width: 90vw; max-height: 90vh; border-radius: 4px; }
    .lightbox-close {
      position: absolute; top: 1.5rem; right: 1.5rem;
      background: none; border: none; color: #fff; font-size: 2rem; cursor: pointer;
    }
  </style>
</head>
<body>

<!-- NAV -->
<nav id="nav">
  <a href="#hero" class="nav-logo">
    ${config.logoUrl
      ? `<img src="${escapeHtml(config.logoUrl)}" alt="${escapeHtml(config.name)}"/>`
      : escapeHtml(config.name)}
  </a>
  <ul class="nav-links">
    <li><a href="#about">About</a></li>
    <li><a href="#music">Music</a></li>
    ${config.videoLinks.length ? `<li><a href="#videos">Videos</a></li>` : ''}
    ${config.tourDates.length ? `<li><a href="#events">Events</a></li>` : ''}
    ${config.appleMusicUrl ? `<li><a href="${escapeHtml(config.appleMusicUrl)}" target="_blank" rel="noopener" class="nav-cta">Apple Music</a></li>` : ''}
  </ul>
  <button class="hamburger" onclick="toggleMobile()" aria-label="Menu">
    <span></span><span></span><span></span>
  </button>
</nav>

<!-- MOBILE NAV -->
<div class="mobile-nav" id="mobileNav">
  <button class="mobile-close" onclick="toggleMobile()">&times;</button>
  <a href="#about" onclick="toggleMobile()">About</a>
  <a href="#music" onclick="toggleMobile()">Music</a>
  ${config.videoLinks.length ? `<a href="#videos" onclick="toggleMobile()">Videos</a>` : ''}
  ${config.tourDates.length ? `<a href="#events" onclick="toggleMobile()">Events</a>` : ''}
  ${config.appleMusicUrl ? `<a href="${escapeHtml(config.appleMusicUrl)}" target="_blank" rel="noopener">Apple Music</a>` : ''}
</div>

<!-- HERO -->
<section id="hero">
  ${config.heroImageUrl ? `<div class="hero-bg" style="background-image:url('${escapeHtml(config.heroImageUrl)}')"></div>` : '<div class="hero-bg" style="background:var(--dark)"></div>'}
  <div class="hero-gradient"></div>
  <div class="hero-accent"></div>
  <div class="hero-content">
    ${config.genre ? `<p class="hero-label">${escapeHtml(config.genre)}${config.location ? ' · ' + escapeHtml(config.location) : ''}</p>` : ''}
    <h1 class="hero-name">
      ${escapeHtml(config.name).split(' ').map((w, i) =>
        i === Math.floor(escapeHtml(config.name).split(' ').length / 2) && escapeHtml(config.name).split(' ').length > 1
          ? `<span>${w}</span>` : w
      ).join(' ')}
    </h1>
    ${config.tagline ? `<p class="hero-tagline">${escapeHtml(config.tagline)}</p>` : ''}
    <div class="hero-btns">
      ${config.appleMusicUrl ? `<a href="${escapeHtml(config.appleMusicUrl)}" target="_blank" rel="noopener" class="btn-primary">🎵 Stream Now</a>` : ''}
      <a href="#about" class="btn-outline">Learn More</a>
    </div>
  </div>
  <div class="scroll-hint"><div class="scroll-arrow"></div><span>Scroll</span></div>
</section>

<!-- TICKER -->
<div class="ticker-wrap" aria-hidden="true">
  <div class="ticker-inner">
    <span>${ticker}</span>
    <span aria-hidden="true">${ticker}</span>
  </div>
</div>

<!-- ABOUT -->
<section id="about" class="section">
  <div class="container">
    <div class="about-grid">
      <div class="about-text reveal-left">
        <p class="section-label">The Artist</p>
        <h2 class="section-title">${escapeHtml(config.name)}</h2>
        <div class="divider"></div>
        ${config.bio ? config.bio.split('\n\n').map(p => `<p>${escapeHtml(p)}</p>`).join('') : ''}
        ${config.appleMusicUrl ? `<br/><a href="${escapeHtml(config.appleMusicUrl)}" target="_blank" rel="noopener" class="btn-primary" style="margin-top:.5rem">Listen on Apple Music</a>` : ''}
      </div>
      ${config.heroImageUrl ? `
      <div class="about-img-wrap reveal">
        <img src="${escapeHtml(config.heroImageUrl)}" alt="${escapeHtml(config.name)}"/>
      </div>` : ''}
    </div>
  </div>
</section>

<!-- MUSIC -->
<section id="music" class="section section-alt">
  <div class="container">
    <p class="section-label reveal">Discography</p>
    <h2 class="section-title reveal">Music</h2>
    <div class="divider reveal"></div>
    ${renderMusicSection(config)}
  </div>
</section>

${config.galleryImages.length ? `
<!-- GALLERY -->
<section id="gallery" class="section">
  <div class="container">
    <p class="section-label reveal">Photos</p>
    <h2 class="section-title reveal">Gallery</h2>
    <div class="divider reveal"></div>
    <div class="gallery-grid">
      ${renderGallery(config.galleryImages)}
    </div>
  </div>
</section>` : ''}

${config.videoLinks.length ? `
<!-- VIDEOS -->
<section id="videos" class="section section-alt">
  <div class="container">
    <p class="section-label reveal">Watch</p>
    <h2 class="section-title reveal">Videos</h2>
    <div class="divider reveal"></div>
    <div class="video-grid">
      ${renderVideos(config.videoLinks)}
    </div>
  </div>
</section>` : ''}

<!-- CUSTOM SECTIONS -->
${renderCustomSections(config.customSections)}

<!-- EVENTS -->
<section id="events" class="section${config.videoLinks.length ? '' : ' section-alt'}">
  <div class="container">
    <p class="section-label reveal">Live</p>
    <h2 class="section-title reveal">Tour</h2>
    <div class="divider reveal"></div>
    <div class="events-list">
      ${renderTourDates(config.tourDates)}
    </div>
  </div>
</section>

<!-- CONNECT -->
<section id="connect">
  <div class="container">
    <p class="section-label">Stay Connected</p>
    <h2 class="section-title">Get Updates</h2>
    <p class="connect-sub">Be the first to know about new music, videos, and tour dates.</p>
    <form class="connect-form" onsubmit="handleSubscribe(event)">
      <input type="email" placeholder="your@email.com" required/>
      <button type="submit" id="sub-btn">Subscribe</button>
    </form>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="footer-logo">${escapeHtml(config.name)}</div>
        ${config.tagline ? `<p class="footer-tagline">${escapeHtml(config.tagline)}</p>` : ''}
        <div class="footer-socials">
          ${config.appleMusicUrl ? `<a href="${escapeHtml(config.appleMusicUrl)}" target="_blank" rel="noopener">Music</a>` : ''}
          ${config.contactEmail ? `<a href="mailto:${escapeHtml(config.contactEmail)}">Contact</a>` : ''}
        </div>
      </div>
      <div class="footer-col">
        <h4>Navigate</h4>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#music">Music</a></li>
          ${config.videoLinks.length ? `<li><a href="#videos">Videos</a></li>` : ''}
          ${config.tourDates.length ? `<li><a href="#events">Events</a></li>` : ''}
        </ul>
      </div>
      <div class="footer-col">
        <h4>Music</h4>
        <ul>
          ${config.appleMusicUrl ? `<li><a href="${escapeHtml(config.appleMusicUrl)}" target="_blank" rel="noopener">Apple Music</a></li>` : ''}
        </ul>
      </div>
      <div class="footer-col">
        <h4>Business</h4>
        <ul>
          ${config.bookingEmail ? `<li><a href="mailto:${escapeHtml(config.bookingEmail)}">Booking</a></li>` : ''}
          ${config.pressEmail ? `<li><a href="mailto:${escapeHtml(config.pressEmail)}">Press</a></li>` : ''}
          ${config.contactEmail ? `<li><a href="mailto:${escapeHtml(config.contactEmail)}">Contact</a></li>` : ''}
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© <span id="yr"></span> ${escapeHtml(config.name)}. All rights reserved.</span>
      <span>Built with <a href="/" style="color:var(--primary);text-decoration:none">Artist Sites</a></span>
    </div>
  </div>
</footer>

<!-- LIGHTBOX -->
<div class="lightbox" id="lightbox" onclick="closeLightbox()">
  <button class="lightbox-close">&times;</button>
  <img id="lightbox-img" src="" alt=""/>
</div>

<script>
  // Auto year
  document.getElementById('yr').textContent = new Date().getFullYear();

  // Nav scroll
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40));

  // Mobile nav
  function toggleMobile() {
    document.getElementById('mobileNav').classList.toggle('open');
  }

  // Reveal
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal, .reveal-left').forEach(el => revealObs.observe(el));

  // Lightbox
  function openLightbox(src) {
    document.getElementById('lightbox-img').src = src;
    document.getElementById('lightbox').classList.add('open');
  }
  function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  // Open video
  function openVideo(url) { window.open(url, '_blank', 'noopener'); }

  // Subscribe form
  function handleSubscribe(e) {
    e.preventDefault();
    const btn = document.getElementById('sub-btn');
    btn.textContent = "You're In! 🎵";
    setTimeout(() => btn.textContent = 'Subscribe', 3000);
    e.target.reset();
  }

  ${config.itunesArtistId ? `
  // iTunes API
  let allTracks = [];
  (async () => {
    const loading = document.getElementById('music-loading');
    try {
      const res = await fetch('https://itunes.apple.com/lookup?id=${escapeHtml(config.itunesArtistId)}&entity=song&limit=50&country=US');
      const data = await res.json();
      allTracks = (data.results || [])
        .filter(r => r.wrapperType === 'track' && r.previewUrl)
        .sort((a,b) => new Date(b.releaseDate) - new Date(a.releaseDate));
      loading.style.display = 'none';
      renderTracks(allTracks);
    } catch(e) {
      loading.style.display = 'none';
      document.getElementById('music-grid').innerHTML = '<p style="color:var(--muted)">Could not load music. Check back soon.</p>';
    }
  })();

  function bigArt(url) { return (url||'').replace('100x100','400x400'); }
  function fmtTime(ms) {
    const s = Math.floor(ms/1000); return Math.floor(s/60)+':'+(s%60).toString().padStart(2,'0');
  }

  function renderTracks(tracks) {
    document.getElementById('music-grid').innerHTML = tracks.map(t => \`
      <div class="track-card">
        <div class="track-art">
          <img src="\${bigArt(t.artworkUrl100)}" alt="\${t.trackName}" loading="lazy"/>
          <div class="track-play" id="play-\${t.trackId}" onclick="handlePlay(\${t.trackId}, '\${t.previewUrl}', this)">▶</div>
        </div>
        <div class="track-info">
          <div class="track-name">\${t.trackName}</div>
          <div class="track-meta">\${t.collectionName||''} · \${new Date(t.releaseDate).getFullYear()}</div>
          <div class="track-progress"><div class="track-progress-fill" id="prog-\${t.trackId}"></div></div>
          \${t.trackViewUrl ? \`<a href="\${t.trackViewUrl}" target="_blank" rel="noopener" class="track-buy">Buy on iTunes ↗</a>\` : ''}
        </div>
      </div>\`).join('');
  }

  window.filterTracks = function(type, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filtered = type === 'all' ? allTracks : allTracks.filter(t => {
      const isSingle = (t.collectionName||'').toLowerCase().includes('single');
      return type === 'single' ? isSingle : !isSingle;
    });
    renderTracks(filtered);
  };

  let currentAudio = null, currentId = null;
  window.handlePlay = function(id, url, btn) {
    if (currentAudio && currentId === id) {
      currentAudio.paused ? currentAudio.play() : currentAudio.pause();
      btn.textContent = currentAudio.paused ? '▶' : '⏸';
      btn.classList.toggle('playing', !currentAudio.paused);
      return;
    }
    if (currentAudio) { currentAudio.pause(); }
    if (currentId) {
      const prev = document.getElementById('play-'+currentId);
      if(prev){ prev.textContent='▶'; prev.classList.remove('playing'); }
      const pp = document.getElementById('prog-'+currentId);
      if(pp) pp.style.width='0';
    }
    currentAudio = new Audio(url);
    currentId = id;
    currentAudio.play();
    btn.textContent = '⏸'; btn.classList.add('playing');
    currentAudio.addEventListener('timeupdate', () => {
      const prog = document.getElementById('prog-'+id);
      if(prog && currentAudio.duration) prog.style.width=(currentAudio.currentTime/currentAudio.duration*100)+'%';
    });
    currentAudio.addEventListener('ended', () => {
      btn.textContent='▶'; btn.classList.remove('playing');
      const prog = document.getElementById('prog-'+id);
      if(prog) prog.style.width='0';
      currentAudio=null; currentId=null;
    });
  };
  ` : ''}
</script>
</body>
</html>`;
}
