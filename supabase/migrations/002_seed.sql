-- ── Seed: 5 Test Artist Accounts ─────────────────────────────────────────────
-- These use a shared dev user ID. Replace with real user IDs after sign-up.
-- To use: run this after creating a user with email dev@artistsites.com

do $$
declare
  dev_user_id uuid := '00000000-0000-0000-0000-000000000001'; -- placeholder
  pb_id    uuid := uuid_generate_v4();
  ga_id    uuid := uuid_generate_v4();
  val_id   uuid := uuid_generate_v4();
  ral_id   uuid := uuid_generate_v4();
  rj_id    uuid := uuid_generate_v4();
begin

-- ── Preacher Bishop ──────────────────────────────────────────────────────────
insert into artists (id, user_id, name, slug) values
  (pb_id, dev_user_id, 'Preacher Bishop', 'preacher-bishop');

insert into site_configs (artist_id, name, tagline, genre, location,
  apple_music_url, itunes_artist_id, accent_color, font_choice,
  bio, ticker_items, video_links)
values (
  pb_id,
  'Preacher Bishop',
  'Straight from the BX — no frills, just bars.',
  'Hip-Hop',
  'The Bronx, NY',
  'https://music.apple.com/us/artist/preacher-bishop/1001243712',
  '1001243712',
  '#C41E3A',
  'oswald',
  E'Preacher Bishop is a Bronx-bred MC who has spent over a decade grinding through the independent scene. With a catalog of 40+ tracks, his music blends street narratives with introspective lyricism.\n\nHis sound is raw and unfiltered — hip-hop in its purest form, built in the tradition of New York City.',
  ARRAY['Preacher Bishop', 'The Bronx', 'UNDENIABLE', 'WHERE I BE', 'Streets Is My Soul', 'Hip-Hop', 'New York City', 'MY TURN'],
  '[{"title":"Latest Video","url":"https://www.youtube.com/results?search_query=preacher+bishop+bronx"}]'
);

insert into deployments (artist_id, subdomain, status)
  values (pb_id, 'preacher-bishop', 'pending');

insert into subscriptions (artist_id, plan, status)
  values (pb_id, 'free', 'active');

-- ── Gaitta ───────────────────────────────────────────────────────────────────
insert into artists (id, user_id, name, slug) values
  (ga_id, dev_user_id, 'Gaitta', 'gaitta');

insert into site_configs (artist_id, name, tagline, genre, location,
  apple_music_url, itunes_artist_id, accent_color, font_choice,
  bio, ticker_items, video_links)
values (
  ga_id,
  'Gaitta',
  'Sound without borders.',
  'R&B / Soul',
  'New York, NY',
  'https://music.apple.com/us/artist/gaitta/200728658',
  '200728658',
  '#C9A84C',
  'bebas',
  E'Gaitta is a recording artist whose music transcends genre. Drawing from R&B, soul, and Afrobeat influences, his sound tells stories of travel, growth, and identity.\n\nWith a catalog spanning multiple continents and cultures, Gaitta continues to build a sound that is entirely his own.',
  ARRAY['Gaitta', 'R&B', 'Soul', 'New York', 'Sound Without Borders', 'Afrobeat'],
  '[{"title":"Music Video","url":"https://www.youtube.com/results?search_query=gaitta+music"}]'
);

insert into deployments (artist_id, subdomain, status)
  values (ga_id, 'gaitta', 'pending');

insert into subscriptions (artist_id, plan, status)
  values (ga_id, 'free', 'active');

-- ── Valentino ────────────────────────────────────────────────────────────────
insert into artists (id, user_id, name, slug) values
  (val_id, dev_user_id, 'Valentino', 'valentino');

insert into site_configs (artist_id, name, tagline, genre, location,
  apple_music_url, itunes_artist_id, accent_color, font_choice,
  bio, ticker_items, static_albums, video_links)
values (
  val_id,
  'Valentino',
  'Good Energy. Every Time.',
  'Hip-Hop / Rap',
  'New York, NY',
  'https://music.apple.com/us/artist/valentino',
  '',
  '#D4AF37',
  'oswald',
  E'Valentino is a New York-based rapper bringing good energy to every room. His music is a blend of street wisdom and positive ambition, built for the culture.\n\nWith projects like Tino Brown and a growing catalog, Valentino is one to watch.',
  ARRAY['Valentino', 'Good Energy', 'Hip-Hop', 'New York', 'Tino Brown'],
  '[{"title":"Tino Brown","year":"2024","url":"https://music.apple.com/us/album/","artworkUrl":""},{"title":"Good Energy","year":"2023","url":"https://music.apple.com/us/album/","artworkUrl":""}]',
  '[{"title":"Good Energy (Official Video)","url":"https://www.youtube.com/results?search_query=valentino+good+energy"}]'
);

insert into deployments (artist_id, subdomain, status)
  values (val_id, 'valentino', 'pending');

insert into subscriptions (artist_id, plan, status)
  values (val_id, 'free', 'active');

-- ── Rich & Loyal ─────────────────────────────────────────────────────────────
insert into artists (id, user_id, name, slug) values
  (ral_id, dev_user_id, 'Rich & Loyal', 'rich-and-loyal');

insert into site_configs (artist_id, name, tagline, genre, location,
  apple_music_url, itunes_artist_id, accent_color, secondary_color, font_choice,
  bio, ticker_items, video_links)
values (
  ral_id,
  'Rich & Loyal',
  'The Label. The Movement. The Sound.',
  'Hip-Hop',
  'New York, NY',
  'https://music.apple.com/us/artist/rich-loyal',
  '',
  '#C41E3A',
  '#D4AF37',
  'oswald',
  E'Rich & Loyal is an independent hip-hop label out of New York City, home to Rich Mo and Preacher Bishop.\n\nFounded on the principles of loyalty and authenticity, the label represents artists who grind for their craft and stay true to the culture.',
  ARRAY['Rich & Loyal', 'The Label', 'Hip-Hop', 'New York', 'Rich Mo', 'Preacher Bishop', 'Independent'],
  '[{"title":"Rich & Loyal - Official","url":"https://www.youtube.com/results?search_query=rich+and+loyal+hiphop"}]'
);

insert into deployments (artist_id, subdomain, status)
  values (ral_id, 'rich-and-loyal', 'pending');

insert into subscriptions (artist_id, plan, status)
  values (ral_id, 'free', 'active');

-- ── Ric Jilla ────────────────────────────────────────────────────────────────
insert into artists (id, user_id, name, slug) values
  (rj_id, dev_user_id, 'Ric Jilla', 'ric-jilla');

insert into site_configs (artist_id, name, tagline, genre, location,
  apple_music_url, itunes_artist_id, accent_color, secondary_color, font_choice,
  bio, ticker_items, video_links)
values (
  rj_id,
  'Ric Jilla',
  'The Pride of Indiana.',
  'Hip-Hop / Rap',
  'Indiana',
  'https://music.apple.com/us/artist/ric-jilla/412440938',
  '412440938',
  '#9E1B32',
  '#C9A84C',
  'bebas',
  E'One of the first rappers from Indiana to appear on BET, Ric Jilla has built a legacy that spans music, media, and community. His catalog is a testament to resilience — real stories, real sound.\n\nFounded the Brother Jill Foundation, giving back to the community that made him.',
  ARRAY['Ric Jilla', 'Pride of Indiana', 'BET', 'Hip-Hop', 'Brother Jill Foundation', 'Indiana'],
  '[{"title":"Official Website","url":"https://digitalartcrew.github.io/ric-jilla-web/"},{"title":"Watch on YouTube","url":"https://www.youtube.com/results?search_query=Ric+Jilla+rapper"}]'
);

insert into deployments (artist_id, subdomain, status)
  values (rj_id, 'ric-jilla', 'pending');

insert into subscriptions (artist_id, plan, status)
  values (rj_id, 'free', 'active');

end $$;
