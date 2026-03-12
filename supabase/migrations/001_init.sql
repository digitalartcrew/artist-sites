-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── Artists ──────────────────────────────────────────────────────────────────
create table artists (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid references auth.users(id) on delete cascade,
  name       text not null,
  slug       text not null unique,
  created_at timestamptz not null default now()
);

alter table artists enable row level security;
create policy "Artists: owner access" on artists
  using (auth.uid() = user_id);

-- ── Site Configs ─────────────────────────────────────────────────────────────
create table site_configs (
  id                uuid primary key default uuid_generate_v4(),
  artist_id         uuid not null references artists(id) on delete cascade,
  -- Identity
  name              text not null default '',
  tagline           text not null default '',
  genre             text not null default '',
  location          text not null default '',
  -- Media
  logo_url          text not null default '',
  hero_image_url    text not null default '',
  gallery_images    text[] not null default '{}',
  -- Music
  apple_music_url   text not null default '',
  itunes_artist_id  text not null default '',
  static_albums     jsonb not null default '[]',
  -- Videos
  video_links       jsonb not null default '[]',
  -- Contact
  contact_email     text not null default '',
  contact_phone     text not null default '',
  booking_email     text not null default '',
  press_email       text not null default '',
  -- Bio
  bio               text not null default '',
  -- Branding
  accent_color      text not null default '#C41E3A',
  secondary_color   text not null default '',
  font_choice       text not null default 'oswald',
  -- Dynamic
  ticker_items      text[] not null default '{}',
  tour_dates        jsonb not null default '[]',
  custom_sections   jsonb not null default '[]',
  updated_at        timestamptz not null default now()
);

alter table site_configs enable row level security;
create policy "SiteConfigs: owner access" on site_configs
  using (
    artist_id in (select id from artists where user_id = auth.uid())
  );

-- ── Deployments ──────────────────────────────────────────────────────────────
create table deployments (
  id                    uuid primary key default uuid_generate_v4(),
  artist_id             uuid not null references artists(id) on delete cascade,
  cloudflare_project_id text not null default '',
  subdomain             text not null,
  custom_domain         text,
  status                text not null default 'pending',
  deployed_at           timestamptz,
  created_at            timestamptz not null default now()
);

alter table deployments enable row level security;
create policy "Deployments: owner access" on deployments
  using (
    artist_id in (select id from artists where user_id = auth.uid())
  );

-- ── Subscriptions ────────────────────────────────────────────────────────────
create table subscriptions (
  id                      uuid primary key default uuid_generate_v4(),
  artist_id               uuid not null references artists(id) on delete cascade unique,
  stripe_customer_id      text not null default '',
  stripe_subscription_id  text not null default '',
  plan                    text not null default 'free',
  status                  text not null default 'active',
  updated_at              timestamptz not null default now()
);

alter table subscriptions enable row level security;
create policy "Subscriptions: owner access" on subscriptions
  using (
    artist_id in (select id from artists where user_id = auth.uid())
  );

-- ── Config history (for revert) ──────────────────────────────────────────────
create table config_history (
  id           uuid primary key default uuid_generate_v4(),
  artist_id    uuid not null references artists(id) on delete cascade,
  config       jsonb not null,
  prompt       text not null default '',
  created_at   timestamptz not null default now()
);

alter table config_history enable row level security;
create policy "History: owner access" on config_history
  using (
    artist_id in (select id from artists where user_id = auth.uid())
  );
