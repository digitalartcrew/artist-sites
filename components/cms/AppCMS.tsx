'use client';
import { useState, useTransition } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import type {
  CmsData, CmsTrack, CmsGig, CmsBlogPost,
  CmsVaultItem, CmsMerchItem,
} from '@/lib/cms-types';

interface Props {
  artistId: string;
  initial: CmsData;
}

let idCounter = Date.now();
const uid = () => String(++idCounter);

export default function AppCMS({ artistId, initial }: Props) {
  const [cms, setCms] = useState<CmsData>(initial);
  const [isPending, startTransition] = useTransition();

  const save = (patch: Partial<CmsData>) => {
    setCms(prev => ({ ...prev, ...patch }));
  };

  const handleSave = () => {
    startTransition(async () => {
      const res = await fetch('/api/cms', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...cms, artistId }),
      });
      if (res.ok) toast.success('App content saved');
      else toast.error('Save failed');
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">App CMS</h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Managing content for <span className="text-white font-mono">ric-jilla-ios</span>
            {' · '}
            <span className="text-zinc-400">API: <span className="font-mono">/api/app/{cms.slug}</span></span>
          </p>
        </div>
        <Button onClick={handleSave} disabled={isPending} className="bg-green-600 hover:bg-green-500 text-white font-bold">
          {isPending ? 'Saving…' : 'Save All Changes'}
        </Button>
      </div>

      {cms.updatedAt && (
        <p className="text-xs text-zinc-600">Last saved: {new Date(cms.updatedAt).toLocaleString()}</p>
      )}

      <Tabs defaultValue="profile">
        <TabsList className="flex flex-wrap gap-1 h-auto bg-zinc-900 border border-zinc-800 p-1">
          {['profile', 'home', 'music', 'shows', 'blog', 'vault', 'merch'].map(t => (
            <TabsTrigger key={t} value={t} className="capitalize text-xs px-3 py-1.5">
              {t}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* ── PROFILE ── */}
        <TabsContent value="profile" className="space-y-4 pt-4">
          <SectionNote>Artist identity shown in the app drawer, profile header, and About section.</SectionNote>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Artist Name">
              <Input value={cms.profile.name} onChange={e => save({ profile: { ...cms.profile, name: e.target.value } })} />
            </Field>
            <Field label="Tagline">
              <Input value={cms.profile.tagline} onChange={e => save({ profile: { ...cms.profile, tagline: e.target.value } })} placeholder="The Pride of Indiana" />
            </Field>
            <Field label="Location">
              <Input value={cms.profile.location} onChange={e => save({ profile: { ...cms.profile, location: e.target.value } })} placeholder="Hammond, Indiana" />
            </Field>
            <Field label="Apple Music URL">
              <Input value={cms.profile.appleUrl} onChange={e => save({ profile: { ...cms.profile, appleUrl: e.target.value } })} placeholder="https://music.apple.com/us/artist/..." />
            </Field>
            <Field label="Booking Email">
              <Input type="email" value={cms.profile.bookingEmail} onChange={e => save({ profile: { ...cms.profile, bookingEmail: e.target.value } })} />
            </Field>
            <Field label="Foundation / Press Email">
              <Input type="email" value={cms.profile.foundationEmail} onChange={e => save({ profile: { ...cms.profile, foundationEmail: e.target.value } })} />
            </Field>
          </div>
          <Field label="Bio">
            <Textarea
              rows={8}
              value={cms.profile.bio}
              onChange={e => save({ profile: { ...cms.profile, bio: e.target.value } })}
              placeholder="Artist biography — separate paragraphs with blank lines."
            />
          </Field>
          <Separator className="bg-zinc-800" />
          <p className="text-sm font-semibold">Photos (URLs or upload to CDN)</p>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Primary Photo URL" hint="Hero card, chat avatar, blog featured">
              <Input value={cms.profile.photoUrl} onChange={e => save({ profile: { ...cms.profile, photoUrl: e.target.value } })} placeholder="https://..." />
            </Field>
            <Field label="Secondary Photo URL" hint="Live stream background">
              <Input value={cms.profile.photo2Url} onChange={e => save({ profile: { ...cms.profile, photo2Url: e.target.value } })} placeholder="https://..." />
            </Field>
          </div>
        </TabsContent>

        {/* ── HOME / LIVE ── */}
        <TabsContent value="home" className="space-y-4 pt-4">
          <SectionNote>Controls the home screen hero card and live stream status.</SectionNote>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Announcement Title" hint='"OFFICIAL ANNOUNCEMENT"'>
              <Input value={cms.hero.announcementTitle} onChange={e => save({ hero: { ...cms.hero, announcementTitle: e.target.value } })} />
            </Field>
            <Field label="Announcement Body" hint='"THE URBAN WORLD TOUR — TICKETS LIVE"'>
              <Input value={cms.hero.announcementBody} onChange={e => save({ hero: { ...cms.hero, announcementBody: e.target.value } })} />
            </Field>
            <Field label="CTA Button Text">
              <Input value={cms.hero.ctaText} onChange={e => save({ hero: { ...cms.hero, ctaText: e.target.value } })} placeholder="GET TICKETS" />
            </Field>
            <Field label="Fake Viewer Count" hint="Displayed during live stream">
              <Input value={cms.hero.viewerCount} onChange={e => save({ hero: { ...cms.hero, viewerCount: e.target.value } })} placeholder="91.9K" />
            </Field>
            <Field label="Live Event Title" hint="Shown in the stream window">
              <Input value={cms.hero.liveEventTitle} onChange={e => save({ hero: { ...cms.hero, liveEventTitle: e.target.value } })} placeholder="Ric Jilla Live — Urban World Tour" />
            </Field>
          </div>

          <Separator className="bg-zinc-800" />

          <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-700 bg-zinc-900">
            <div className="flex-1">
              <p className="font-bold text-sm">🔴 Live Stream Status</p>
              <p className="text-xs text-zinc-500 mt-0.5">
                Toggle this ON when Ric is live. The app switches the Live screen from upcoming shows to the active stream view.
              </p>
            </div>
            <button
              onClick={() => save({ hero: { ...cms.hero, isLive: !cms.hero.isLive } })}
              className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${cms.hero.isLive ? 'bg-red-600' : 'bg-zinc-700'}`}
            >
              <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${cms.hero.isLive ? 'translate-x-8' : 'translate-x-1'}`} />
            </button>
            <Badge className={cms.hero.isLive ? 'bg-red-600 text-white' : 'bg-zinc-700 text-zinc-300'}>
              {cms.hero.isLive ? 'LIVE' : 'OFF'}
            </Badge>
          </div>
        </TabsContent>

        {/* ── MUSIC ── */}
        <TabsContent value="music" className="space-y-4 pt-4">
          <SectionNote>Music catalog shown in the Music tab. Vault-only tracks are locked behind the Vault Pass.</SectionNote>
          <Button
            variant="outline" size="sm"
            onClick={() => save({ tracks: [...cms.tracks, {
              id: uid(), title: 'New Track', duration: '0:00',
              albumArt: '', albumArtColor: '#1A1A1A', isVaultOnly: false,
              genre: 'Hip-Hop', releaseYear: new Date().getFullYear().toString(),
              previewUrl: '', appleUrl: '',
            }] })}
          >
            + Add Track
          </Button>

          <div className="space-y-3">
            {cms.tracks.map((track, i) => (
              <TrackEditor
                key={track.id}
                track={track}
                onUpdate={updated => {
                  const arr = [...cms.tracks]; arr[i] = updated; save({ tracks: arr });
                }}
                onRemove={() => save({ tracks: cms.tracks.filter((_, idx) => idx !== i) })}
              />
            ))}
          </div>
        </TabsContent>

        {/* ── SHOWS ── */}
        <TabsContent value="shows" className="space-y-4 pt-4">
          <SectionNote>Upcoming shows displayed on the Live tab and Home "Next Show" card.</SectionNote>
          <Button
            variant="outline" size="sm"
            onClick={() => save({ gigs: [...cms.gigs, {
              id: uid(), venue: '', city: '', country: '',
              date: '', month: '', day: '', ticketUrl: '', isSoldOut: false,
            }] })}
          >
            + Add Show
          </Button>

          <div className="space-y-3">
            {cms.gigs.map((gig, i) => (
              <GigEditor
                key={gig.id}
                gig={gig}
                onUpdate={updated => {
                  const arr = [...cms.gigs]; arr[i] = updated; save({ gigs: arr });
                }}
                onRemove={() => save({ gigs: cms.gigs.filter((_, idx) => idx !== i) })}
              />
            ))}
          </div>
        </TabsContent>

        {/* ── BLOG ── */}
        <TabsContent value="blog" className="space-y-4 pt-4">
          <SectionNote>Stories shown in the Blog drawer. First post is always the featured card.</SectionNote>
          <Button
            variant="outline" size="sm"
            onClick={() => save({ blogPosts: [...cms.blogPosts, {
              id: uid(), title: 'New Post', excerpt: '',
              date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              readTime: '5 min read', coverColor: '#1A1A1A', category: 'STORY', content: '',
            }] })}
          >
            + Add Post
          </Button>

          <div className="space-y-3">
            {cms.blogPosts.map((post, i) => (
              <BlogEditor
                key={post.id}
                post={post}
                isFeatured={i === 0}
                onUpdate={updated => {
                  const arr = [...cms.blogPosts]; arr[i] = updated; save({ blogPosts: arr });
                }}
                onRemove={() => save({ blogPosts: cms.blogPosts.filter((_, idx) => idx !== i) })}
              />
            ))}
          </div>
        </TabsContent>

        {/* ── VAULT ── */}
        <TabsContent value="vault" className="space-y-4 pt-4">
          <SectionNote>Exclusive content visible only to Vault Pass holders.</SectionNote>
          <Button
            variant="outline" size="sm"
            onClick={() => save({ vaultItems: [...cms.vaultItems, {
              id: uid(), title: 'New Vault Item', type: 'track',
              date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
              coverColor: '#1A1A1A', url: '',
            }] })}
          >
            + Add Vault Item
          </Button>

          <div className="space-y-3">
            {cms.vaultItems.map((item, i) => (
              <VaultEditor
                key={item.id}
                item={item}
                onUpdate={updated => {
                  const arr = [...cms.vaultItems]; arr[i] = updated; save({ vaultItems: arr });
                }}
                onRemove={() => save({ vaultItems: cms.vaultItems.filter((_, idx) => idx !== i) })}
              />
            ))}
          </div>
        </TabsContent>

        {/* ── MERCH ── */}
        <TabsContent value="merch" className="space-y-4 pt-4">
          <SectionNote>Products in the Store drawer. Toggle New and Sold Out status instantly.</SectionNote>
          <Button
            variant="outline" size="sm"
            onClick={() => save({ merch: [...cms.merch, {
              id: uid(), name: 'New Product', price: '$0',
              category: 'apparel', imageUrl: '',
              gradient: ['#1A1A1A', '#2D2D2D'], isNew: true, isSoldOut: false,
            }] })}
          >
            + Add Product
          </Button>

          <div className="space-y-3">
            {cms.merch.map((item, i) => (
              <MerchEditor
                key={item.id}
                item={item}
                onUpdate={updated => {
                  const arr = [...cms.merch]; arr[i] = updated; save({ merch: arr });
                }}
                onRemove={() => save({ merch: cms.merch.filter((_, idx) => idx !== i) })}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Button onClick={handleSave} disabled={isPending} className="w-full bg-green-600 hover:bg-green-500 text-white font-bold mt-4">
        {isPending ? 'Saving…' : 'Save All Changes'}
      </Button>
    </div>
  );
}

// ── Sub-editors ────────────────────────────────────────────────────────────────

function TrackEditor({ track, onUpdate, onRemove }: {
  track: CmsTrack;
  onUpdate: (t: CmsTrack) => void;
  onRemove: () => void;
}) {
  const [open, setOpen] = useState(false);
  const u = (patch: Partial<CmsTrack>) => onUpdate({ ...track, ...patch });

  return (
    <div className="border border-zinc-700 rounded-xl bg-zinc-900/50">
      <button
        className="w-full flex items-center gap-3 px-4 py-3 text-left"
        onClick={() => setOpen(o => !o)}
      >
        <span className="text-lg">{track.isVaultOnly ? '🔒' : '🎵'}</span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm truncate">{track.title || 'Untitled'}</p>
          <p className="text-xs text-zinc-500">{track.releaseYear} · {track.duration}{track.isVaultOnly ? ' · Vault Only' : ''}</p>
        </div>
        <span className="text-zinc-500 text-xs">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-zinc-800 pt-3">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Title">
              <Input value={track.title} onChange={e => u({ title: e.target.value })} />
            </Field>
            <Field label="Duration (MM:SS)">
              <Input value={track.duration} onChange={e => u({ duration: e.target.value })} placeholder="3:56" />
            </Field>
            <Field label="Genre">
              <Input value={track.genre} onChange={e => u({ genre: e.target.value })} />
            </Field>
            <Field label="Release Year">
              <Input value={track.releaseYear} onChange={e => u({ releaseYear: e.target.value })} placeholder="2025" />
            </Field>
          </div>
          <Field label="Album Art URL">
            <Input value={track.albumArt} onChange={e => u({ albumArt: e.target.value })} placeholder="https://..." />
          </Field>
          <Field label="Preview Audio URL" hint="Apple Music or Cloudinary .m4a / .mp3">
            <Input value={track.previewUrl} onChange={e => u({ previewUrl: e.target.value })} placeholder="https://..." />
          </Field>
          <Field label="Apple Music Link">
            <Input value={track.appleUrl} onChange={e => u({ appleUrl: e.target.value })} placeholder="https://music.apple.com/..." />
          </Field>
          {track.isVaultOnly && (
            <Field label="Lyrics (vault-only)">
              <Textarea rows={6} value={track.lyrics ?? ''} onChange={e => u({ lyrics: e.target.value })} placeholder="Verse 1..." />
            </Field>
          )}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <span className="text-sm text-zinc-400">Vault Only</span>
              <button
                onClick={() => u({ isVaultOnly: !track.isVaultOnly })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${track.isVaultOnly ? 'bg-yellow-600' : 'bg-zinc-700'}`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${track.isVaultOnly ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </label>
            <button onClick={onRemove} className="text-xs text-red-400 hover:text-red-300 transition-colors">
              ✕ Remove
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function GigEditor({ gig, onUpdate, onRemove }: {
  gig: CmsGig;
  onUpdate: (g: CmsGig) => void;
  onRemove: () => void;
}) {
  const u = (patch: Partial<CmsGig>) => onUpdate({ ...gig, ...patch });

  return (
    <div className="border border-zinc-700 rounded-xl p-4 bg-zinc-900/50 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">🎤</span>
          <div>
            <p className="font-semibold text-sm">{gig.venue || 'New Show'}</p>
            <p className="text-xs text-zinc-500">{gig.date || 'No date set'}{gig.isSoldOut ? ' · SOLD OUT' : ''}</p>
          </div>
        </div>
        <button onClick={onRemove} className="text-xs text-red-400 hover:text-red-300">✕ Remove</button>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <Field label="Month (MMM)">
          <Input value={gig.month} onChange={e => u({ month: e.target.value.toUpperCase() })} placeholder="MAY" className="uppercase" />
        </Field>
        <Field label="Day">
          <Input value={gig.day} onChange={e => u({ day: e.target.value })} placeholder="10" />
        </Field>
        <Field label="Full Date">
          <Input value={gig.date} onChange={e => u({ date: e.target.value })} placeholder="May 10, 2026" />
        </Field>
        <Field label="Venue">
          <Input value={gig.venue} onChange={e => u({ venue: e.target.value })} />
        </Field>
        <Field label="City">
          <Input value={gig.city} onChange={e => u({ city: e.target.value })} />
        </Field>
        <Field label="State / Country">
          <Input value={gig.country} onChange={e => u({ country: e.target.value })} placeholder="IN, IL, NY..." />
        </Field>
      </div>
      <Field label="Ticket URL">
        <Input value={gig.ticketUrl} onChange={e => u({ ticketUrl: e.target.value })} placeholder="https://ticketmaster.com/..." />
      </Field>
      <label className="flex items-center gap-2 cursor-pointer">
        <button
          onClick={() => u({ isSoldOut: !gig.isSoldOut })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${gig.isSoldOut ? 'bg-red-600' : 'bg-zinc-700'}`}
        >
          <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${gig.isSoldOut ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
        <span className="text-sm text-zinc-400">Mark as Sold Out</span>
      </label>
    </div>
  );
}

function BlogEditor({ post, isFeatured, onUpdate, onRemove }: {
  post: CmsBlogPost;
  isFeatured: boolean;
  onUpdate: (p: CmsBlogPost) => void;
  onRemove: () => void;
}) {
  const [open, setOpen] = useState(false);
  const u = (patch: Partial<CmsBlogPost>) => onUpdate({ ...post, ...patch });

  return (
    <div className="border border-zinc-700 rounded-xl bg-zinc-900/50">
      <button
        className="w-full flex items-center gap-3 px-4 py-3 text-left"
        onClick={() => setOpen(o => !o)}
      >
        {isFeatured && <Badge className="bg-yellow-600 text-black text-xs shrink-0">Featured</Badge>}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm truncate">{post.title || 'Untitled'}</p>
          <p className="text-xs text-zinc-500">{post.category} · {post.date} · {post.readTime}</p>
        </div>
        <span className="text-zinc-500 text-xs">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-zinc-800 pt-3">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Title">
              <Input value={post.title} onChange={e => u({ title: e.target.value })} />
            </Field>
            <Field label="Category">
              <Input value={post.category} onChange={e => u({ category: e.target.value.toUpperCase() })} placeholder="LEGACY, STUDIO DIARY..." className="uppercase" />
            </Field>
            <Field label="Date">
              <Input value={post.date} onChange={e => u({ date: e.target.value })} placeholder="Apr 5, 2026" />
            </Field>
            <Field label="Read Time">
              <Input value={post.readTime} onChange={e => u({ readTime: e.target.value })} placeholder="6 min read" />
            </Field>
            <Field label="Cover Color (hex)">
              <div className="flex gap-2">
                <Input value={post.coverColor} onChange={e => u({ coverColor: e.target.value })} placeholder="#1A1A2E" className="flex-1" />
                <input type="color" value={post.coverColor || '#1A1A1A'} onChange={e => u({ coverColor: e.target.value })} className="h-10 w-10 rounded cursor-pointer border border-zinc-700" />
              </div>
            </Field>
          </div>
          <Field label="Excerpt">
            <Textarea rows={2} value={post.excerpt} onChange={e => u({ excerpt: e.target.value })} placeholder="Short preview shown in the blog list..." />
          </Field>
          <Field label="Full Content (Markdown)" hint="Optional — shown in detail view">
            <Textarea rows={8} value={post.content ?? ''} onChange={e => u({ content: e.target.value })} placeholder="# Title&#10;&#10;Paragraph..." />
          </Field>
          <div className="flex justify-end">
            <button onClick={onRemove} className="text-xs text-red-400 hover:text-red-300">✕ Remove Post</button>
          </div>
        </div>
      )}
    </div>
  );
}

function VaultEditor({ item, onUpdate, onRemove }: {
  item: CmsVaultItem;
  onUpdate: (v: CmsVaultItem) => void;
  onRemove: () => void;
}) {
  const u = (patch: Partial<CmsVaultItem>) => onUpdate({ ...item, ...patch });

  const TYPE_EMOJI: Record<string, string> = {
    track: '🎵', video: '🎬', session: '🎙️', document: '📄',
  };

  return (
    <div className="border border-zinc-700 rounded-xl p-4 bg-zinc-900/50 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">{TYPE_EMOJI[item.type] ?? '📁'}</span>
          <div>
            <p className="font-semibold text-sm">{item.title || 'Untitled'}</p>
            <p className="text-xs text-zinc-500 capitalize">{item.type} · {item.date}{item.duration ? ` · ${item.duration}` : ''}</p>
          </div>
        </div>
        <button onClick={onRemove} className="text-xs text-red-400 hover:text-red-300">✕</button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Title">
          <Input value={item.title} onChange={e => u({ title: e.target.value })} />
        </Field>
        <Field label="Type">
          <select
            value={item.type}
            onChange={e => u({ type: e.target.value as CmsVaultItem['type'] })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm text-white outline-none"
          >
            <option value="track">Track</option>
            <option value="video">Video</option>
            <option value="session">Session</option>
            <option value="document">Document</option>
          </select>
        </Field>
        <Field label="Date">
          <Input value={item.date} onChange={e => u({ date: e.target.value })} placeholder="Apr 2026" />
        </Field>
        <Field label="Duration (optional)">
          <Input value={item.duration ?? ''} onChange={e => u({ duration: e.target.value })} placeholder="3:47" />
        </Field>
      </div>
      <Field label="Access URL (CDN link, Cloudinary, etc.)">
        <Input value={item.url ?? ''} onChange={e => u({ url: e.target.value })} placeholder="https://res.cloudinary.com/..." />
      </Field>
    </div>
  );
}

function MerchEditor({ item, onUpdate, onRemove }: {
  item: CmsMerchItem;
  onUpdate: (m: CmsMerchItem) => void;
  onRemove: () => void;
}) {
  const u = (patch: Partial<CmsMerchItem>) => onUpdate({ ...item, ...patch });

  return (
    <div className="border border-zinc-700 rounded-xl p-4 bg-zinc-900/50 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Color preview */}
          <div
            className="w-10 h-10 rounded-lg shrink-0"
            style={{ background: `linear-gradient(135deg, ${item.gradient[0]}, ${item.gradient[1]})` }}
          />
          <div>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-sm">{item.name}</p>
              {item.isNew && <Badge className="bg-green-600 text-white text-[10px] px-1.5 py-0">NEW</Badge>}
              {item.isSoldOut && <Badge className="bg-red-600 text-white text-[10px] px-1.5 py-0">SOLD OUT</Badge>}
            </div>
            <p className="text-xs text-zinc-500">{item.price} · {item.category}</p>
          </div>
        </div>
        <button onClick={onRemove} className="text-xs text-red-400 hover:text-red-300">✕</button>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <Field label="Name">
          <Input value={item.name} onChange={e => u({ name: e.target.value })} />
        </Field>
        <Field label="Price">
          <Input value={item.price} onChange={e => u({ price: e.target.value })} placeholder="$65" />
        </Field>
        <Field label="Category">
          <select
            value={item.category}
            onChange={e => u({ category: e.target.value as CmsMerchItem['category'] })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm text-white outline-none"
          >
            <option value="apparel">Apparel</option>
            <option value="vinyl">Vinyl</option>
            <option value="accessories">Accessories</option>
          </select>
        </Field>
      </div>
      <Field label="Product Image URL">
        <Input value={item.imageUrl} onChange={e => u({ imageUrl: e.target.value })} placeholder="https://..." />
      </Field>
      <div className="flex gap-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <button
            onClick={() => u({ isNew: !item.isNew })}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${item.isNew ? 'bg-green-600' : 'bg-zinc-700'}`}
          >
            <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${item.isNew ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
          <span className="text-sm text-zinc-400">New</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <button
            onClick={() => u({ isSoldOut: !item.isSoldOut })}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${item.isSoldOut ? 'bg-red-600' : 'bg-zinc-700'}`}
          >
            <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${item.isSoldOut ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
          <span className="text-sm text-zinc-400">Sold Out</span>
        </label>
      </div>
    </div>
  );
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{label}</Label>
      {children}
      {hint && <p className="text-xs text-zinc-600">{hint}</p>}
    </div>
  );
}

function SectionNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-zinc-500">
      {children}
    </div>
  );
}
