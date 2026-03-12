'use client';
import { useState, useTransition } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import type { SiteConfig, TourDate, CustomSection } from '@/lib/types';
import { nanoid } from './nanoid';

interface Props {
  artistId: string;
  initial: Partial<SiteConfig>;
  onSaved: (config: Partial<SiteConfig>) => void;
}

const ACCENT_PRESETS = [
  { label: 'Red',   value: '#C41E3A' },
  { label: 'Gold',  value: '#D4AF37' },
  { label: 'Blue',  value: '#0066FF' },
  { label: 'Green', value: '#00C896' },
  { label: 'Purple',value: '#9333EA' },
  { label: 'White', value: '#FFFFFF' },
];

export default function SiteEditor({ artistId, initial, onSaved }: Props) {
  const [cfg, setCfg] = useState<Partial<SiteConfig>>(initial);
  const [isPending, startTransition] = useTransition();

  const set = (key: keyof SiteConfig, value: unknown) =>
    setCfg(prev => ({ ...prev, [key]: value }));

  const handleSave = () => {
    startTransition(async () => {
      const res = await fetch('/api/sites', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ artistId, config: cfg }),
      });
      if (res.ok) {
        toast.success('Site saved');
        onSaved(cfg);
      } else {
        toast.error('Save failed');
      }
    });
  };

  const handleDeploy = () => {
    startTransition(async () => {
      toast.loading('Deploying site…', { id: 'deploy' });
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ artistId }),
      });
      if (res.ok) {
        const { url } = await res.json();
        toast.success('Site deployed!', { id: 'deploy', description: url, duration: 6000 });
      } else {
        toast.error('Deploy failed', { id: 'deploy' });
      }
    });
  };

  // Tour date helpers
  const addTourDate = () => {
    const dates: TourDate[] = [...(cfg.tourDates ?? []), {
      month: '', day: '', year: '', name: '', venue: '', type: 'HEADLINER', ticketUrl: '',
    }];
    set('tourDates', dates);
  };
  const updateTourDate = (i: number, key: keyof TourDate, val: string) => {
    const dates = [...(cfg.tourDates ?? [])];
    dates[i] = { ...dates[i], [key]: val };
    set('tourDates', dates);
  };
  const removeTourDate = (i: number) =>
    set('tourDates', (cfg.tourDates ?? []).filter((_, idx) => idx !== i));

  // Custom section helpers
  const addSection = () => {
    const sections: CustomSection[] = [...(cfg.customSections ?? []), {
      id: nanoid(), imageUrl: '', heading: '', body: '',
    }];
    set('customSections', sections);
  };
  const updateSection = (i: number, key: keyof CustomSection, val: string) => {
    const secs = [...(cfg.customSections ?? [])];
    secs[i] = { ...secs[i], [key]: val };
    set('customSections', secs);
  };
  const removeSection = (i: number) =>
    set('customSections', (cfg.customSections ?? []).filter((_, idx) => idx !== i));

  // Video helpers
  const addVideo = () =>
    set('videoLinks', [...(cfg.videoLinks ?? []), { title: '', url: '' }]);
  const updateVideo = (i: number, key: 'title' | 'url', val: string) => {
    const vids = [...(cfg.videoLinks ?? [])];
    vids[i] = { ...vids[i], [key]: val };
    set('videoLinks', vids);
  };
  const removeVideo = (i: number) =>
    set('videoLinks', (cfg.videoLinks ?? []).filter((_, idx) => idx !== i));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Edit Your Site</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSave} disabled={isPending}>Save</Button>
          <Button onClick={handleDeploy} disabled={isPending}>Deploy Site</Button>
        </div>
      </div>

      <Tabs defaultValue="identity">
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="identity">Identity</TabsTrigger>
          <TabsTrigger value="music">Music</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="design">Design</TabsTrigger>
        </TabsList>

        {/* ── IDENTITY ── */}
        <TabsContent value="identity" className="space-y-4 pt-4">
          <Field label="Artist Name">
            <Input value={cfg.name ?? ''} onChange={e => set('name', e.target.value)} placeholder="Your name or stage name" />
          </Field>
          <Field label="Tagline">
            <Input value={cfg.tagline ?? ''} onChange={e => set('tagline', e.target.value)} placeholder="Short one-liner" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Genre">
              <Input value={cfg.genre ?? ''} onChange={e => set('genre', e.target.value)} placeholder="Hip-Hop, R&B, Pop…" />
            </Field>
            <Field label="Location">
              <Input value={cfg.location ?? ''} onChange={e => set('location', e.target.value)} placeholder="City, State" />
            </Field>
          </div>
          <Field label="Biography">
            <Textarea
              value={cfg.bio ?? ''}
              onChange={e => set('bio', e.target.value)}
              rows={6}
              placeholder="Your story. Separate paragraphs with a blank line."
            />
          </Field>
          <Separator />
          <div className="grid grid-cols-2 gap-4">
            <Field label="Contact Email">
              <Input type="email" value={cfg.contactEmail ?? ''} onChange={e => set('contactEmail', e.target.value)} />
            </Field>
            <Field label="Contact Phone">
              <Input value={cfg.contactPhone ?? ''} onChange={e => set('contactPhone', e.target.value)} />
            </Field>
            <Field label="Booking Email">
              <Input type="email" value={cfg.bookingEmail ?? ''} onChange={e => set('bookingEmail', e.target.value)} />
            </Field>
            <Field label="Press Email">
              <Input type="email" value={cfg.pressEmail ?? ''} onChange={e => set('pressEmail', e.target.value)} />
            </Field>
          </div>
          <Field label="Ticker Text (comma-separated)">
            <Input
              value={(cfg.tickerItems ?? []).join(', ')}
              onChange={e => set('tickerItems', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
              placeholder="Your name, genre, city, album name…"
            />
          </Field>
        </TabsContent>

        {/* ── MUSIC ── */}
        <TabsContent value="music" className="space-y-4 pt-4">
          <Field label="Apple Music URL">
            <Input value={cfg.appleMusicUrl ?? ''} onChange={e => set('appleMusicUrl', e.target.value)} placeholder="https://music.apple.com/us/artist/..." />
          </Field>
          <Field label="iTunes Artist ID" hint="Leave blank to use static albums below">
            <Input value={cfg.itunesArtistId ?? ''} onChange={e => set('itunesArtistId', e.target.value)} placeholder="e.g. 1001243712 — auto-loads your catalog" />
          </Field>
          <Separator />
          <p className="text-sm text-muted-foreground font-medium">Music Videos (YouTube links)</p>
          {(cfg.videoLinks ?? []).map((v, i) => (
            <div key={i} className="grid grid-cols-[1fr_2fr_auto] gap-2 items-end">
              <Field label="Title">
                <Input value={v.title} onChange={e => updateVideo(i, 'title', e.target.value)} placeholder="Video title" />
              </Field>
              <Field label="YouTube URL">
                <Input value={v.url} onChange={e => updateVideo(i, 'url', e.target.value)} placeholder="https://youtube.com/watch?v=..." />
              </Field>
              <Button variant="destructive" size="sm" onClick={() => removeVideo(i)} className="mb-0.5">✕</Button>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={addVideo}>+ Add Video</Button>
        </TabsContent>

        {/* ── MEDIA ── */}
        <TabsContent value="media" className="space-y-4 pt-4">
          <Field label="Logo URL" hint="Paste a direct image URL or upload to Supabase Storage">
            <Input value={cfg.logoUrl ?? ''} onChange={e => set('logoUrl', e.target.value)} placeholder="https://..." />
          </Field>
          <Field label="Hero / Background Image URL">
            <Input value={cfg.heroImageUrl ?? ''} onChange={e => set('heroImageUrl', e.target.value)} placeholder="https://..." />
          </Field>
          <Field label="Gallery Images (one URL per line)">
            <Textarea
              value={(cfg.galleryImages ?? []).join('\n')}
              onChange={e => set('galleryImages', e.target.value.split('\n').map(s => s.trim()).filter(Boolean))}
              rows={5}
              placeholder="https://image1.jpg&#10;https://image2.jpg"
            />
          </Field>
          <Separator />
          <p className="text-sm font-medium text-muted-foreground">Custom Sections (image + text blocks)</p>
          {(cfg.customSections ?? []).map((s, i) => (
            <div key={s.id} className="border border-border rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-muted-foreground">Section {i + 1}</span>
                <Button variant="ghost" size="sm" onClick={() => removeSection(i)}>✕ Remove</Button>
              </div>
              <Field label="Heading">
                <Input value={s.heading} onChange={e => updateSection(i, 'heading', e.target.value)} />
              </Field>
              <Field label="Body Text">
                <Textarea rows={3} value={s.body} onChange={e => updateSection(i, 'body', e.target.value)} />
              </Field>
              <Field label="Image URL">
                <Input value={s.imageUrl} onChange={e => updateSection(i, 'imageUrl', e.target.value)} placeholder="https://..." />
              </Field>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={addSection}>+ Add Section</Button>
        </TabsContent>

        {/* ── EVENTS ── */}
        <TabsContent value="events" className="space-y-4 pt-4">
          <p className="text-sm text-muted-foreground">Add upcoming tour dates. Leave empty to show a "More dates soon" message.</p>
          {(cfg.tourDates ?? []).map((d, i) => (
            <div key={i} className="border border-border rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-muted-foreground">Date {i + 1}</span>
                <Button variant="ghost" size="sm" onClick={() => removeTourDate(i)}>✕ Remove</Button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <Field label="Month (e.g. APR)">
                  <Input value={d.month} onChange={e => updateTourDate(i, 'month', e.target.value)} placeholder="APR" />
                </Field>
                <Field label="Day">
                  <Input value={d.day} onChange={e => updateTourDate(i, 'day', e.target.value)} placeholder="12" />
                </Field>
                <Field label="Year">
                  <Input value={d.year} onChange={e => updateTourDate(i, 'year', e.target.value)} placeholder="2026" />
                </Field>
              </div>
              <Field label="Show Name">
                <Input value={d.name} onChange={e => updateTourDate(i, 'name', e.target.value)} />
              </Field>
              <Field label="Venue (e.g. Club Name — City, State)">
                <Input value={d.venue} onChange={e => updateTourDate(i, 'venue', e.target.value)} />
              </Field>
              <div className="grid grid-cols-2 gap-2">
                <Field label="Type (HEADLINER / FEATURE)">
                  <Input value={d.type} onChange={e => updateTourDate(i, 'type', e.target.value)} />
                </Field>
                <Field label="Ticket URL">
                  <Input value={d.ticketUrl} onChange={e => updateTourDate(i, 'ticketUrl', e.target.value)} placeholder="https://..." />
                </Field>
              </div>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={addTourDate}>+ Add Date</Button>
        </TabsContent>

        {/* ── DESIGN ── */}
        <TabsContent value="design" className="space-y-4 pt-4">
          <Field label="Accent Color">
            <div className="flex gap-2 flex-wrap">
              {ACCENT_PRESETS.map(p => (
                <button
                  key={p.value}
                  className={`w-8 h-8 rounded-full border-2 transition-transform ${cfg.accentColor === p.value ? 'border-white scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: p.value }}
                  onClick={() => set('accentColor', p.value)}
                  title={p.label}
                />
              ))}
              <input
                type="color"
                value={cfg.accentColor ?? '#C41E3A'}
                onChange={e => set('accentColor', e.target.value)}
                className="w-8 h-8 rounded cursor-pointer border border-border"
                title="Custom color"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Current: {cfg.accentColor}</p>
          </Field>
          <Field label="Secondary Color (optional — for label/dual-color sites)">
            <div className="flex gap-2 flex-wrap">
              {ACCENT_PRESETS.map(p => (
                <button
                  key={p.value}
                  className={`w-8 h-8 rounded-full border-2 transition-transform ${cfg.secondaryColor === p.value ? 'border-white scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: p.value }}
                  onClick={() => set('secondaryColor', p.value)}
                  title={p.label}
                />
              ))}
              <input
                type="color"
                value={cfg.secondaryColor || '#D4AF37'}
                onChange={e => set('secondaryColor', e.target.value)}
                className="w-8 h-8 rounded cursor-pointer border border-border"
              />
            </div>
          </Field>
          <Separator />
          <Field label="Heading Font">
            <div className="flex gap-3">
              {(['oswald', 'bebas'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => set('fontChoice', f)}
                  className={`px-4 py-2 rounded border text-sm font-bold transition-colors ${cfg.fontChoice === f ? 'border-white bg-white text-black' : 'border-border text-muted-foreground hover:border-white'}`}
                >
                  {f === 'oswald' ? 'OSWALD' : 'BEBAS NEUE'}
                </button>
              ))}
            </div>
          </Field>
        </TabsContent>
      </Tabs>

      <div className="flex gap-2 pt-2">
        <Button onClick={handleSave} disabled={isPending} className="flex-1">Save Changes</Button>
        <Button onClick={handleDeploy} disabled={isPending} variant="default" className="flex-1 bg-green-600 hover:bg-green-500">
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
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
