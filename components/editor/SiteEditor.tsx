'use client';
import { useState, useTransition, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import type { SiteConfig, ArtistLink } from '@/lib/types';
import { nanoid } from './nanoid';

interface Props {
  artistId: string;
  initial: Partial<SiteConfig>;
  onSaved: (config: Partial<SiteConfig>) => void;
}

const ACCENT_PRESETS = [
  { label: 'Rose',      value: '#C4768A' },
  { label: 'Mauve',     value: '#C48EAC' },
  { label: 'Champagne', value: '#C9A070' },
  { label: 'Wine',      value: '#8B2252' },
  { label: 'Red',       value: '#C41E3A' },
  { label: 'Gold',      value: '#D4AF37' },
  { label: 'Purple',    value: '#9333EA' },
  { label: 'Blue',      value: '#0066FF' },
  { label: 'Green',     value: '#00C896' },
  { label: 'White',     value: '#FFFFFF' },
];

const PLATFORMS = [
  { value: 'spotify',      label: 'Spotify' },
  { value: 'apple-music',  label: 'Apple Music' },
  { value: 'youtube',      label: 'YouTube' },
  { value: 'instagram',    label: 'Instagram' },
  { value: 'tiktok',       label: 'TikTok' },
  { value: 'twitter',      label: 'X / Twitter' },
  { value: 'soundcloud',   label: 'SoundCloud' },
  { value: 'bandcamp',     label: 'Bandcamp' },
  { value: 'facebook',     label: 'Facebook' },
  { value: 'threads',      label: 'Threads' },
  { value: 'website',      label: 'Website' },
  { value: 'email',        label: 'Email' },
  { value: 'custom',       label: 'Custom' },
];

export default function SiteEditor({ artistId, initial, onSaved }: Props) {
  const [cfg, setCfg] = useState<Partial<SiteConfig>>(initial);
  const [isPending, startTransition] = useTransition();
  const [generatingLogo, setGeneratingLogo] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const set = (key: keyof SiteConfig, value: unknown) =>
    setCfg(prev => ({ ...prev, [key]: value }));

  const handleSave = () => {
    startTransition(async () => {
      const res = await fetch('/api/sites', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ artistId, config: cfg }),
      });
      if (res.ok) { toast.success('Saved'); onSaved(cfg); }
      else toast.error('Save failed');
    });
  };

  const handleDeploy = () => {
    startTransition(async () => {
      toast.loading('Deploying…', { id: 'deploy' });
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ artistId }),
      });
      if (res.ok) {
        const { url } = await res.json();
        toast.success('Deployed!', { id: 'deploy', description: url, duration: 6000 });
      } else {
        toast.error('Deploy failed', { id: 'deploy' });
      }
    });
  };

  // ── Logo upload ────────────────────────────────────────────────────────────
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { toast.error('Image must be under 2 MB'); return; }
    const reader = new FileReader();
    reader.onload = () => set('logoUrl', reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleGenerateLogo = async () => {
    setGeneratingLogo(true);
    try {
      const res = await fetch('/api/logo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cfg.name ?? 'Artist',
          accentColor: cfg.accentColor ?? '#C41E3A',
          fontChoice: cfg.fontChoice ?? 'oswald',
        }),
      });
      if (res.ok) {
        const { svgDataUrl } = await res.json();
        set('logoUrl', svgDataUrl);
        toast.success('AI logo generated');
      } else {
        toast.error('Logo generation failed');
      }
    } catch {
      toast.error('Logo generation failed');
    }
    setGeneratingLogo(false);
  };

  // ── Link helpers ───────────────────────────────────────────────────────────
  const links: ArtistLink[] = cfg.links ?? [];

  const addLink = () => {
    set('links', [...links, { id: nanoid(), platform: 'spotify', label: 'Spotify', url: '' }]);
  };

  const updateLink = (i: number, patch: Partial<ArtistLink>) => {
    const updated = [...links];
    updated[i] = { ...updated[i], ...patch };
    // Auto-set label from platform if user hasn't customised it
    if (patch.platform && updated[i].label === (PLATFORMS.find(p => p.value === links[i].platform)?.label ?? '')) {
      updated[i].label = PLATFORMS.find(p => p.value === patch.platform)?.label ?? '';
    }
    set('links', updated);
  };

  const removeLink = (i: number) =>
    set('links', links.filter((_, idx) => idx !== i));

  const moveLink = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= links.length) return;
    const updated = [...links];
    [updated[i], updated[j]] = [updated[j], updated[i]];
    set('links', updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Edit Your Page</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSave} disabled={isPending} size="sm">Save</Button>
          <Button onClick={handleDeploy} disabled={isPending} size="sm">Deploy</Button>
        </div>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="logo">Logo</TabsTrigger>
          <TabsTrigger value="links">Links</TabsTrigger>
          <TabsTrigger value="design">Design</TabsTrigger>
        </TabsList>

        {/* ── PROFILE ── */}
        <TabsContent value="profile" className="space-y-4 pt-4">
          <Field label="Artist / Act Name">
            <Input value={cfg.name ?? ''} onChange={e => set('name', e.target.value)} placeholder="Your name or stage name" />
          </Field>
          <Field label="Tagline" hint="One punchy line shown under your name">
            <Input value={cfg.tagline ?? ''} onChange={e => set('tagline', e.target.value)} placeholder="e.g. Straight from the BX — no frills, just bars." />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Genre">
              <Input value={cfg.genre ?? ''} onChange={e => set('genre', e.target.value)} placeholder="Hip-Hop, R&B, Pop…" />
            </Field>
            <Field label="Location">
              <Input value={cfg.location ?? ''} onChange={e => set('location', e.target.value)} placeholder="City, State" />
            </Field>
          </div>
          <Field label="Background Image URL" hint="Full-page background photo (optional)">
            <Input value={cfg.heroImageUrl ?? ''} onChange={e => set('heroImageUrl', e.target.value)} placeholder="https://…" />
          </Field>
        </TabsContent>

        {/* ── LOGO ── */}
        <TabsContent value="logo" className="space-y-5 pt-4">
          {/* Preview */}
          <div className="flex flex-col items-center gap-3">
            <div
              className="w-24 h-24 rounded-full border-2 overflow-hidden flex items-center justify-center bg-zinc-800"
              style={{ borderColor: cfg.accentColor ?? '#C41E3A', boxShadow: `0 0 20px ${cfg.accentColor ?? '#C41E3A'}44` }}
            >
              {cfg.logoUrl
                ? <img src={cfg.logoUrl} alt="Logo preview" className="w-full h-full object-cover" />
                : <span className="text-3xl font-black" style={{ color: cfg.accentColor ?? '#C41E3A', fontFamily: 'Oswald, sans-serif' }}>
                    {(cfg.name ?? '?').charAt(0).toUpperCase()}
                  </span>}
            </div>
            <p className="text-xs text-zinc-500">Logo preview</p>
          </div>

          <Separator className="bg-zinc-800" />

          {/* Upload */}
          <div className="space-y-2">
            <p className="text-sm font-semibold">Upload an image</p>
            <p className="text-xs text-zinc-500">JPG, PNG, or WebP — max 2 MB. Stored as data URL.</p>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
              Choose File
            </Button>
          </div>

          <Separator className="bg-zinc-800" />

          {/* URL */}
          <Field label="Or paste an image URL">
            <Input
              value={cfg.logoUrl?.startsWith('data:') ? '' : (cfg.logoUrl ?? '')}
              onChange={e => set('logoUrl', e.target.value)}
              placeholder="https://your-cdn.com/logo.png"
            />
          </Field>

          <Separator className="bg-zinc-800" />

          {/* AI generate */}
          <div className="space-y-2">
            <p className="text-sm font-semibold">AI Logo Creator</p>
            <p className="text-xs text-zinc-500">
              Generate a text-based SVG logo from your artist name and brand color. Requires ANTHROPIC_API_KEY.
            </p>
            <Button
              size="sm"
              onClick={handleGenerateLogo}
              disabled={generatingLogo || !cfg.name}
              className="bg-red-600 hover:bg-red-500 text-white"
            >
              {generatingLogo ? 'Generating…' : '✦ Generate AI Logo'}
            </Button>
          </div>

          {cfg.logoUrl && (
            <>
              <Separator className="bg-zinc-800" />
              <Button variant="ghost" size="sm" className="text-zinc-500" onClick={() => set('logoUrl', '')}>
                Remove logo
              </Button>
            </>
          )}
        </TabsContent>

        {/* ── LINKS ── */}
        <TabsContent value="links" className="space-y-4 pt-4">
          <p className="text-xs text-zinc-500">Add your links. They appear as cards on your page in this order.</p>

          {links.length === 0 && (
            <div className="text-center py-8 border border-dashed border-zinc-700 rounded-xl text-zinc-500 text-sm">
              No links yet — add your first one below.
            </div>
          )}

          {links.map((link, i) => (
            <div key={link.id} className="border border-zinc-700 rounded-xl p-4 space-y-3 bg-zinc-900/50">
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  <button
                    onClick={() => moveLink(i, -1)}
                    disabled={i === 0}
                    className="px-2 py-1 text-xs text-zinc-500 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Move up"
                  >↑</button>
                  <button
                    onClick={() => moveLink(i, 1)}
                    disabled={i === links.length - 1}
                    className="px-2 py-1 text-xs text-zinc-500 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Move down"
                  >↓</button>
                </div>
                <button
                  onClick={() => removeLink(i)}
                  className="text-xs text-zinc-500 hover:text-red-400 transition-colors"
                >
                  ✕ Remove
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Platform">
                  <select
                    value={link.platform}
                    onChange={e => updateLink(i, { platform: e.target.value })}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm text-white outline-none focus:border-zinc-500"
                  >
                    {PLATFORMS.map(p => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Display Label">
                  <Input
                    value={link.label}
                    onChange={e => updateLink(i, { label: e.target.value })}
                    placeholder="e.g. Stream on Spotify"
                  />
                </Field>
              </div>

              <Field label="URL">
                <Input
                  value={link.url}
                  onChange={e => updateLink(i, { url: e.target.value })}
                  placeholder={link.platform === 'email' ? 'mailto:you@example.com' : 'https://…'}
                />
              </Field>
            </div>
          ))}

          <Button variant="outline" size="sm" onClick={addLink} className="w-full border-dashed border-zinc-700 text-zinc-400 hover:text-white">
            + Add Link
          </Button>
        </TabsContent>

        {/* ── DESIGN ── */}
        <TabsContent value="design" className="space-y-5 pt-4">
          <Field label="Accent Color">
            <div className="flex gap-2 flex-wrap items-center">
              {ACCENT_PRESETS.map(p => (
                <button
                  key={p.value}
                  className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${cfg.accentColor === p.value ? 'border-white scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: p.value }}
                  onClick={() => set('accentColor', p.value)}
                  title={p.label}
                />
              ))}
              <input
                type="color"
                value={cfg.accentColor ?? '#C41E3A'}
                onChange={e => set('accentColor', e.target.value)}
                className="w-8 h-8 rounded cursor-pointer border border-zinc-700"
                title="Custom color"
              />
            </div>
            <p className="text-xs text-zinc-500 mt-1">Current: {cfg.accentColor}</p>
          </Field>

          <Separator className="bg-zinc-800" />

          <Field label="Heading Font">
            <div className="flex gap-2 flex-wrap">
              {([
                { value: 'cormorant', label: 'Cormorant', hint: 'Elegant / R&B' },
                { value: 'playfair',  label: 'Playfair',  hint: 'Editorial'     },
                { value: 'oswald',    label: 'Oswald',    hint: 'Bold / Hip-Hop' },
                { value: 'bebas',     label: 'Bebas',     hint: 'Impact'        },
              ] as const).map(f => (
                <button
                  key={f.value}
                  onClick={() => set('fontChoice', f.value)}
                  title={f.hint}
                  className={`px-3 py-2 rounded border text-xs font-bold transition-colors ${cfg.fontChoice === f.value ? 'border-white bg-white text-black' : 'border-zinc-700 text-zinc-400 hover:border-white hover:text-white'}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-zinc-500 mt-1">Hover a font to see its style.</p>
          </Field>
        </TabsContent>
      </Tabs>

      <div className="flex gap-2 pt-2">
        <Button onClick={handleSave} disabled={isPending} variant="outline" className="flex-1">Save</Button>
        <Button onClick={handleDeploy} disabled={isPending} className="flex-1 bg-red-600 hover:bg-red-500">
          Save & Deploy
        </Button>
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      {children}
      {hint && <p className="text-xs text-zinc-500">{hint}</p>}
    </div>
  );
}
