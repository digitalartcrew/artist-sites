'use client';
import { useEffect, useState } from 'react';
import { Plus, Trash2, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import type { CmsData, CmsTrack, CmsGig, CmsBlogPost, CmsVaultItem, CmsMerchItem } from '@/lib/cms-types';

// ── Reusable primitives ───────────────────────────────────────────────────────

function Field({ label, value, onChange, placeholder, type = 'text', rows }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; rows?: number;
}) {
  return (
    <div className="space-y-1">
      <label className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">{label}</label>
      {rows ? (
        <textarea
          rows={rows}
          className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-zinc-500 resize-none"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          type={type}
          className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-zinc-500"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-zinc-300">{label}</span>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-5 rounded-full transition-colors ${checked ? 'bg-white' : 'bg-zinc-700'}`}
      >
        <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-black transition-all ${checked ? 'left-5' : 'left-0.5'}`} />
      </button>
    </div>
  );
}

function Section({ title, children, defaultOpen = false }: {
  title: string; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Card className="bg-zinc-900 border-zinc-800">
      <button
        className="w-full flex items-center justify-between p-5 text-left"
        onClick={() => setOpen(!open)}
      >
        <span className="text-sm font-black uppercase tracking-wider text-white">{title}</span>
        {open ? <ChevronUp size={16} className="text-zinc-500" /> : <ChevronDown size={16} className="text-zinc-500" />}
      </button>
      {open && <CardContent className="pt-0 pb-5 px-5 space-y-4">{children}</CardContent>}
    </Card>
  );
}

// ── CmsEditor ─────────────────────────────────────────────────────────────────

export default function CmsEditor({ artistId }: { artistId: string }) {
  const [cms, setCms] = useState<CmsData | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/cms?artistId=${artistId}`)
      .then((r) => r.json())
      .then(setCms);
  }, [artistId]);

  async function save() {
    if (!cms) return;
    setSaving(true);
    await fetch('/api/cms', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...cms, updatedAt: new Date().toISOString() }),
    });
    setSaving(false);
    toast.success('Content saved');
  }

  if (!cms) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="animate-spin text-zinc-500" size={24} />
      </div>
    );
  }

  function upd<K extends keyof CmsData>(key: K, value: CmsData[K]) {
    setCms((prev) => prev ? { ...prev, [key]: value } : prev);
  }

  // ── Track helpers
  function addTrack() {
    const t: CmsTrack = { id: `t_${Date.now()}`, title: '', duration: '', albumArt: '', albumArtColor: '#1A1A1A', isVaultOnly: false, genre: '', releaseYear: '', previewUrl: '', appleUrl: '' };
    upd('tracks', [...cms.tracks, t]);
  }
  function updTrack(i: number, patch: Partial<CmsTrack>) {
    upd('tracks', cms.tracks.map((t, idx) => idx === i ? { ...t, ...patch } : t));
  }
  function removeTrack(i: number) { upd('tracks', cms.tracks.filter((_, idx) => idx !== i)); }

  // ── Gig helpers
  function addGig() {
    const g: CmsGig = { id: `g_${Date.now()}`, venue: '', city: '', country: '', date: '', month: '', day: '', ticketUrl: '', isSoldOut: false };
    upd('gigs', [...cms.gigs, g]);
  }
  function updGig(i: number, patch: Partial<CmsGig>) {
    upd('gigs', cms.gigs.map((g, idx) => idx === i ? { ...g, ...patch } : g));
  }
  function removeGig(i: number) { upd('gigs', cms.gigs.filter((_, idx) => idx !== i)); }

  // ── Blog helpers
  function addPost() {
    const p: CmsBlogPost = { id: `b_${Date.now()}`, title: '', excerpt: '', date: '', readTime: '', coverColor: '#1A1A1A', category: '' };
    upd('blogPosts', [...cms.blogPosts, p]);
  }
  function updPost(i: number, patch: Partial<CmsBlogPost>) {
    upd('blogPosts', cms.blogPosts.map((p, idx) => idx === i ? { ...p, ...patch } : p));
  }
  function removePost(i: number) { upd('blogPosts', cms.blogPosts.filter((_, idx) => idx !== i)); }

  // ── Vault helpers
  function addVault() {
    const v: CmsVaultItem = { id: `v_${Date.now()}`, title: '', type: 'track', date: '', coverColor: '#1A1A1A' };
    upd('vaultItems', [...cms.vaultItems, v]);
  }
  function updVault(i: number, patch: Partial<CmsVaultItem>) {
    upd('vaultItems', cms.vaultItems.map((v, idx) => idx === i ? { ...v, ...patch } : v));
  }
  function removeVault(i: number) { upd('vaultItems', cms.vaultItems.filter((_, idx) => idx !== i)); }

  // ── Merch helpers
  function addMerch() {
    const m: CmsMerchItem = { id: `m_${Date.now()}`, name: '', price: '', category: 'apparel', imageUrl: '', gradient: ['#1A1A1A', '#2D2D2D'], isNew: false, isSoldOut: false };
    upd('merch', [...cms.merch, m]);
  }
  function updMerch(i: number, patch: Partial<CmsMerchItem>) {
    upd('merch', cms.merch.map((m, idx) => idx === i ? { ...m, ...patch } : m));
  }
  function removeMerch(i: number) { upd('merch', cms.merch.filter((_, idx) => idx !== i)); }

  return (
    <div className="space-y-3">

      {/* Profile */}
      <Section title="Profile" defaultOpen>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Artist Name"    value={cms.profile.name}             onChange={(v) => upd('profile', { ...cms.profile, name: v })} />
          <Field label="Tagline"        value={cms.profile.tagline}          onChange={(v) => upd('profile', { ...cms.profile, tagline: v })} placeholder="Self-made. No label." />
          <Field label="Location"       value={cms.profile.location}         onChange={(v) => upd('profile', { ...cms.profile, location: v })} />
          <Field label="Booking Email"  value={cms.profile.bookingEmail}     onChange={(v) => upd('profile', { ...cms.profile, bookingEmail: v })} type="email" />
          <Field label="Foundation Email" value={cms.profile.foundationEmail} onChange={(v) => upd('profile', { ...cms.profile, foundationEmail: v })} type="email" />
          <Field label="Photo URL"      value={cms.profile.photoUrl}         onChange={(v) => upd('profile', { ...cms.profile, photoUrl: v })} placeholder="https://..." />
          <Field label="Photo 2 URL"    value={cms.profile.photo2Url}        onChange={(v) => upd('profile', { ...cms.profile, photo2Url: v })} placeholder="https://..." />
          <Field label="Icon URL"       value={cms.profile.iconUrl}          onChange={(v) => upd('profile', { ...cms.profile, iconUrl: v })} placeholder="https://..." />
        </div>
        <Field label="Bio" value={cms.profile.bio} onChange={(v) => upd('profile', { ...cms.profile, bio: v })} rows={4} />
      </Section>

      {/* Hero */}
      <Section title="Hero / Announcement">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Announcement Title"    value={cms.hero.announcementTitle} onChange={(v) => upd('hero', { ...cms.hero, announcementTitle: v })} />
          <Field label="CTA Button Text"        value={cms.hero.ctaText}           onChange={(v) => upd('hero', { ...cms.hero, ctaText: v })} />
          <Field label="Viewer Count (display)" value={cms.hero.viewerCount}       onChange={(v) => upd('hero', { ...cms.hero, viewerCount: v })} placeholder="91.9K" />
          <Field label="Live Event Title"       value={cms.hero.liveEventTitle}    onChange={(v) => upd('hero', { ...cms.hero, liveEventTitle: v })} />
        </div>
        <Field label="Announcement Body" value={cms.hero.announcementBody} onChange={(v) => upd('hero', { ...cms.hero, announcementBody: v })} rows={2} />
        <Toggle label="Currently Live" checked={cms.hero.isLive} onChange={(v) => upd('hero', { ...cms.hero, isLive: v })} />
      </Section>

      {/* Tracks */}
      <Section title={`Tracks (${cms.tracks.length})`}>
        {cms.tracks.map((t, i) => (
          <div key={t.id} className="p-3 bg-zinc-800 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-semibold">Track {i + 1}</span>
              <button onClick={() => removeTrack(i)} className="text-red-500 hover:text-red-400 text-xs flex items-center gap-1">
                <Trash2 size={12} /> Remove
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Title"       value={t.title}       onChange={(v) => updTrack(i, { title: v })} />
              <Field label="Duration"    value={t.duration}    onChange={(v) => updTrack(i, { duration: v })} placeholder="3:42" />
              <Field label="Genre"       value={t.genre}       onChange={(v) => updTrack(i, { genre: v })} />
              <Field label="Year"        value={t.releaseYear} onChange={(v) => updTrack(i, { releaseYear: v })} />
              <Field label="Album Art URL" value={t.albumArt}  onChange={(v) => updTrack(i, { albumArt: v })} placeholder="https://..." />
              <Field label="Preview URL"   value={t.previewUrl} onChange={(v) => updTrack(i, { previewUrl: v })} placeholder="https://..." />
              <Field label="Apple Music URL" value={t.appleUrl} onChange={(v) => updTrack(i, { appleUrl: v })} placeholder="https://..." />
            </div>
            <Toggle label="Vault Only" checked={t.isVaultOnly} onChange={(v) => updTrack(i, { isVaultOnly: v })} />
          </div>
        ))}
        <Button variant="outline" size="sm" onClick={addTrack} className="border-zinc-700 text-zinc-400 gap-1">
          <Plus size={14} /> Add Track
        </Button>
      </Section>

      {/* Gigs */}
      <Section title={`Gigs (${cms.gigs.length})`}>
        {cms.gigs.map((g, i) => (
          <div key={g.id} className="p-3 bg-zinc-800 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-semibold">Gig {i + 1}</span>
              <button onClick={() => removeGig(i)} className="text-red-500 hover:text-red-400 text-xs flex items-center gap-1">
                <Trash2 size={12} /> Remove
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Field label="Venue"   value={g.venue}     onChange={(v) => updGig(i, { venue: v })} />
              <Field label="City"    value={g.city}      onChange={(v) => updGig(i, { city: v })} />
              <Field label="Country" value={g.country}   onChange={(v) => updGig(i, { country: v })} />
              <Field label="Display Date" value={g.date} onChange={(v) => updGig(i, { date: v })} placeholder="May 10, 2026" />
              <Field label="Month (short)" value={g.month} onChange={(v) => updGig(i, { month: v })} placeholder="MAY" />
              <Field label="Day"     value={g.day}       onChange={(v) => updGig(i, { day: v })} placeholder="10" />
              <Field label="Ticket URL" value={g.ticketUrl} onChange={(v) => updGig(i, { ticketUrl: v })} placeholder="https://..." />
            </div>
            <Toggle label="Sold Out" checked={g.isSoldOut} onChange={(v) => updGig(i, { isSoldOut: v })} />
          </div>
        ))}
        <Button variant="outline" size="sm" onClick={addGig} className="border-zinc-700 text-zinc-400 gap-1">
          <Plus size={14} /> Add Gig
        </Button>
      </Section>

      {/* Blog */}
      <Section title={`Blog (${cms.blogPosts.length})`}>
        {cms.blogPosts.map((p, i) => (
          <div key={p.id} className="p-3 bg-zinc-800 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-semibold">Post {i + 1}</span>
              <button onClick={() => removePost(i)} className="text-red-500 hover:text-red-400 text-xs flex items-center gap-1">
                <Trash2 size={12} /> Remove
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Title"     value={p.title}    onChange={(v) => updPost(i, { title: v })} />
              <Field label="Category"  value={p.category} onChange={(v) => updPost(i, { category: v })} placeholder="LEGACY" />
              <Field label="Date"      value={p.date}     onChange={(v) => updPost(i, { date: v })} placeholder="Apr 5, 2026" />
              <Field label="Read Time" value={p.readTime} onChange={(v) => updPost(i, { readTime: v })} placeholder="6 min read" />
            </div>
            <Field label="Excerpt" value={p.excerpt} onChange={(v) => updPost(i, { excerpt: v })} rows={2} />
          </div>
        ))}
        <Button variant="outline" size="sm" onClick={addPost} className="border-zinc-700 text-zinc-400 gap-1">
          <Plus size={14} /> Add Post
        </Button>
      </Section>

      {/* Vault */}
      <Section title={`Vault (${cms.vaultItems.length})`}>
        {cms.vaultItems.map((v, i) => (
          <div key={v.id} className="p-3 bg-zinc-800 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-semibold">Item {i + 1}</span>
              <button onClick={() => removeVault(i)} className="text-red-500 hover:text-red-400 text-xs flex items-center gap-1">
                <Trash2 size={12} /> Remove
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Title"    value={v.title}    onChange={(v2) => updVault(i, { title: v2 })} />
              <Field label="Date"     value={v.date}     onChange={(v2) => updVault(i, { date: v2 })} placeholder="Apr 2026" />
              <Field label="Duration" value={v.duration ?? ''} onChange={(v2) => updVault(i, { duration: v2 })} placeholder="3:47" />
              <Field label="URL"      value={v.url ?? ''} onChange={(v2) => updVault(i, { url: v2 })} placeholder="https://..." />
              <div className="space-y-1">
                <label className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Type</label>
                <select
                  className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 text-sm text-white outline-none"
                  value={v.type}
                  onChange={(e) => updVault(i, { type: e.target.value as CmsVaultItem['type'] })}
                >
                  {['track','video','session','document'].map((t) => (
                    <option key={t} value={t} className="bg-zinc-900">{t}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ))}
        <Button variant="outline" size="sm" onClick={addVault} className="border-zinc-700 text-zinc-400 gap-1">
          <Plus size={14} /> Add Vault Item
        </Button>
      </Section>

      {/* Merch */}
      <Section title={`Merch (${cms.merch.length})`}>
        {cms.merch.map((m, i) => (
          <div key={m.id} className="p-3 bg-zinc-800 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-semibold">Item {i + 1}</span>
              <button onClick={() => removeMerch(i)} className="text-red-500 hover:text-red-400 text-xs flex items-center gap-1">
                <Trash2 size={12} /> Remove
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Name"      value={m.name}     onChange={(v) => updMerch(i, { name: v })} />
              <Field label="Price"     value={m.price}    onChange={(v) => updMerch(i, { price: v })} placeholder="$65" />
              <Field label="Image URL" value={m.imageUrl} onChange={(v) => updMerch(i, { imageUrl: v })} placeholder="https://..." />
              <div className="space-y-1">
                <label className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Category</label>
                <select
                  className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 text-sm text-white outline-none"
                  value={m.category}
                  onChange={(e) => updMerch(i, { category: e.target.value as CmsMerchItem['category'] })}
                >
                  {['apparel','vinyl','accessories'].map((c) => (
                    <option key={c} value={c} className="bg-zinc-900">{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-4">
              <Toggle label="New"      checked={m.isNew}     onChange={(v) => updMerch(i, { isNew: v })} />
              <Toggle label="Sold Out" checked={m.isSoldOut} onChange={(v) => updMerch(i, { isSoldOut: v })} />
            </div>
          </div>
        ))}
        <Button variant="outline" size="sm" onClick={addMerch} className="border-zinc-700 text-zinc-400 gap-1">
          <Plus size={14} /> Add Merch Item
        </Button>
      </Section>

      {/* Save */}
      <Button
        onClick={save}
        disabled={saving}
        className="w-full bg-white text-black hover:bg-zinc-200 font-bold"
      >
        {saving ? 'Saving…' : 'Save All Content'}
      </Button>
    </div>
  );
}
