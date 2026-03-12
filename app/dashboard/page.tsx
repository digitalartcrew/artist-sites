'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Toaster } from '@/components/ui/sonner';
import SiteEditor from '@/components/editor/SiteEditor';
import UpdatePrompt from '@/components/update-prompt/UpdatePrompt';
import type { SiteConfig } from '@/lib/types';

// Artists that have pre-built HTML files on disk (served via /api/preview)
const HAS_PREVIEW_FILE = new Set(['preacher-bishop', 'valentino', 'rich-and-loyal']);

const DEFAULT_CONFIGS: Record<string, Partial<SiteConfig>> = {
  'preacher-bishop-test': {
    name: 'Preacher Bishop', tagline: 'Straight from the BX — no frills, just bars.',
    genre: 'Hip-Hop', location: 'The Bronx, NY',
    accentColor: '#C41E3A', fontChoice: 'oswald',
    bio: 'Preacher Bishop is a Bronx-bred MC who has spent over a decade grinding through the independent scene.\n\nHis sound is raw and unfiltered — hip-hop in its purest form.',
    links: [
      { id: 'pb-1', platform: 'apple-music', label: 'Stream on Apple Music', url: 'https://music.apple.com/us/artist/preacher-bishop/1001243712' },
      { id: 'pb-2', platform: 'youtube',     label: 'Watch on YouTube',      url: 'https://www.youtube.com/results?search_query=preacher+bishop+bronx' },
      { id: 'pb-3', platform: 'instagram',   label: 'Follow on Instagram',   url: 'https://instagram.com' },
    ],
    tourDates: [], customSections: [], galleryImages: [], videoLinks: [], staticAlbums: [],
  },
  'gaitta-test': {
    name: 'Gaitta', tagline: 'Sound without borders.',
    genre: 'R&B / Soul', location: 'New York, NY',
    accentColor: '#C9A84C', fontChoice: 'bebas',
    bio: 'Gaitta is a recording artist whose music transcends genre.\n\nDrawing from R&B, soul, and Afrobeat influences, his sound tells stories of travel, growth, and identity.',
    links: [
      { id: 'ga-1', platform: 'apple-music', label: 'Stream on Apple Music', url: 'https://music.apple.com/us/artist/gaitta/200728658' },
      { id: 'ga-2', platform: 'instagram',   label: 'Follow on Instagram',   url: 'https://instagram.com' },
      { id: 'ga-3', platform: 'youtube',     label: 'Watch on YouTube',      url: 'https://www.youtube.com/results?search_query=gaitta+music' },
    ],
    tourDates: [], customSections: [], galleryImages: [], videoLinks: [], staticAlbums: [],
  },
  'valentino-test': {
    name: 'Valentino', tagline: 'Good Energy. Every Time.',
    genre: 'Hip-Hop / Rap', location: 'New York, NY',
    accentColor: '#D4AF37', fontChoice: 'oswald',
    bio: 'Valentino is a New York-based rapper bringing good energy to every room.\n\nWith projects like Tino Brown and a growing catalog, Valentino is one to watch.',
    links: [
      { id: 'val-1', platform: 'apple-music', label: 'Stream on Apple Music', url: 'https://music.apple.com/us/artist/valentino' },
      { id: 'val-2', platform: 'instagram',   label: 'Follow on Instagram',   url: 'https://instagram.com' },
      { id: 'val-3', platform: 'youtube',     label: 'Watch on YouTube',      url: 'https://www.youtube.com/results?search_query=valentino+good+energy' },
    ],
    tourDates: [], customSections: [], galleryImages: [], videoLinks: [], staticAlbums: [],
  },
  'rich-loyal-test': {
    name: 'Rich & Loyal', tagline: 'The Label. The Movement. The Sound.',
    genre: 'Hip-Hop', location: 'New York, NY',
    accentColor: '#C41E3A', secondaryColor: '#D4AF37', fontChoice: 'oswald',
    bio: 'Rich & Loyal is an independent hip-hop label out of New York City, home to Rich Mo and Preacher Bishop.\n\nFounded on the principles of loyalty and authenticity.',
    links: [
      { id: 'rl-1', platform: 'apple-music', label: 'Stream on Apple Music', url: 'https://music.apple.com/us/artist/rich-loyal' },
      { id: 'rl-2', platform: 'instagram',   label: 'Follow on Instagram',   url: 'https://instagram.com' },
      { id: 'rl-3', platform: 'youtube',     label: 'Watch on YouTube',      url: 'https://www.youtube.com/results?search_query=rich+and+loyal+hiphop' },
    ],
    tourDates: [], customSections: [], galleryImages: [], videoLinks: [], staticAlbums: [],
  },
};

interface Session {
  id: string;
  name: string;
  slug: string;
  color: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [config, setConfig] = useState<Partial<SiteConfig>>({});
  const [previewHtml, setPreviewHtml] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [loadingPreview, setLoadingPreview] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem('artist_session');
    if (!raw) { router.replace('/login'); return; }
    const s: Session = JSON.parse(raw);
    setSession(s);
    setConfig(DEFAULT_CONFIGS[s.id] ?? {});
  }, [router]);

  const handleSaved = (updated: Partial<SiteConfig>) => setConfig(updated);
  const handleAccepted = (updated: SiteConfig) => setConfig(updated);

  const handlePreview = async () => {
    if (!session) return;
    setLoadingPreview(true);

    // Use the pre-built HTML file if it exists for this artist
    if (HAS_PREVIEW_FILE.has(session.slug)) {
      const res = await fetch(`/api/preview?slug=${session.slug}`);
      if (res.ok) {
        setPreviewHtml(await res.text());
        setShowPreview(true);
        setLoadingPreview(false);
        return;
      }
    }

    // Fall back to generating from current config (e.g. Gaitta)
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ artistId: session.id, configOverride: config }),
    });
    if (res.ok) {
      const { html } = await res.json();
      setPreviewHtml(html);
      setShowPreview(true);
    }
    setLoadingPreview(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('artist_session');
    router.push('/login');
  };

  if (!session) return null;

  return (
    <div className="min-h-screen bg-black text-white">
      <Toaster position="top-right" theme="dark" />

      {/* Header */}
      <header className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-black tracking-widest uppercase">Link Stage</h1>
          <p className="text-xs text-zinc-500">AI landing pages for music artists</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold">{session.name}</p>
            <p className="text-xs text-zinc-500">{session.slug}.linkstage.app</p>
          </div>
          <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ backgroundColor: session.color }} />
          <button
            onClick={handleLogout}
            className="text-xs text-zinc-500 hover:text-white border border-zinc-700 hover:border-zinc-500 px-3 py-1.5 rounded-lg transition-colors"
          >
            Sign Out
          </button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-65px)]">
        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto p-6 space-y-6">

            {/* Site status bar */}
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="flex items-center justify-between py-4 px-5">
                <div>
                  <p className="font-black text-lg">{config.name}</p>
                  <p className="text-xs text-zinc-500">
                    {session.slug}.linkstage.app
                    {' · '}
                    <span style={{ color: session.color }}>{config.genre}</span>
                    {' · '}{config.location}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePreview}
                    disabled={loadingPreview}
                    className="border-zinc-700 text-zinc-300"
                  >
                    {loadingPreview ? 'Loading…' : 'Preview'}
                  </Button>
                  <Button size="sm" className="bg-white text-black hover:bg-zinc-200 font-bold">
                    Share Site
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="edit">
              <TabsList className="bg-zinc-900 border border-zinc-800">
                <TabsTrigger value="edit">Edit Site</TabsTrigger>
                <TabsTrigger value="update">AI Update</TabsTrigger>
                <TabsTrigger value="domain">Domain</TabsTrigger>
                <TabsTrigger value="billing">Hosting</TabsTrigger>
              </TabsList>

              <TabsContent value="edit" className="mt-4">
                <Card className="bg-zinc-900 border-zinc-800">
                  <CardContent className="p-5">
                    <SiteEditor
                      artistId={session.id}
                      initial={config}
                      onSaved={handleSaved}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="update" className="mt-4">
                <Card className="bg-zinc-900 border-zinc-800">
                  <CardHeader>
                    <CardTitle className="text-base">What would you like to update on your site?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <UpdatePrompt artistId={session.id} onAccepted={handleAccepted} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="domain" className="mt-4">
                <DomainTab slug={session.slug} />
              </TabsContent>

              <TabsContent value="billing" className="mt-4">
                <BillingTab />
              </TabsContent>
            </Tabs>
          </div>
        </main>

        {/* Preview — full-screen modal so desktop layout renders properly */}
        {showPreview && (
          <div className="fixed inset-0 z-50 flex flex-col bg-black">
            <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-800 shrink-0">
              <span className="text-sm font-semibold text-white">Preview — {session.name}</span>
              <button
                onClick={() => setShowPreview(false)}
                className="text-zinc-400 hover:text-white text-2xl leading-none transition-colors"
                aria-label="Close preview"
              >
                ✕
              </button>
            </div>
            <iframe
              srcDoc={previewHtml}
              className="flex-1 w-full border-0"
              title="Site Preview"
              sandbox="allow-scripts"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function DomainTab({ slug }: { slug: string }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ domainName: string; purchasable: boolean; purchasePrice: number }[]>([]);
  const [searching, setSearching] = useState(false);

  const search = async () => {
    setSearching(true);
    const res = await fetch(`/api/domains?q=${encodeURIComponent(query)}`);
    if (res.ok) setResults(await res.json());
    setSearching(false);
  };

  return (
    <Card className="bg-zinc-900 border-zinc-800">
      <CardHeader>
        <CardTitle className="text-base">Custom Domain</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-3 rounded-lg bg-zinc-800 text-sm">
          <span className="text-zinc-400">Free subdomain: </span>
          <span className="font-mono text-white">{slug}.linkstage.app</span>
          <Badge className="ml-2 bg-green-700 text-white text-xs">Active</Badge>
        </div>
        <Separator className="bg-zinc-800" />
        <p className="text-sm font-semibold">Buy a Custom Domain — $12-15/yr</p>
        <div className="flex gap-2">
          <input
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-zinc-500"
            placeholder="artistname.com"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && search()}
          />
          <Button onClick={search} disabled={searching} size="sm">Search</Button>
        </div>
        {results.map(r => (
          <div key={r.domainName} className="flex items-center justify-between p-3 rounded-lg bg-zinc-800 text-sm">
            <span className="font-mono">{r.domainName}</span>
            <div className="flex items-center gap-2">
              {r.purchasable
                ? <><span className="text-zinc-400">${r.purchasePrice}/yr</span><Button size="sm">Buy</Button></>
                : <Badge variant="secondary">Taken</Badge>}
            </div>
          </div>
        ))}
        <p className="text-xs text-zinc-500">Domains registered via Name.com. Hosting plan required to connect a custom domain.</p>
      </CardContent>
    </Card>
  );
}

function BillingTab() {
  return (
    <div className="space-y-4">
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-5 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-bold">Free Plan</p>
              <p className="text-xs text-zinc-400 mt-1">Subdomain hosting · Unlimited revisions · AI updates</p>
            </div>
            <Badge className="bg-green-700 text-white">Current</Badge>
          </div>
          <Separator className="bg-zinc-800" />
          <div>
            <p className="font-bold">Hosting Plan — $15/month</p>
            <ul className="text-xs text-zinc-400 mt-2 space-y-1">
              <li>✓ Custom domain connection</li>
              <li>✓ SSL certificate</li>
              <li>✓ Priority deployment</li>
              <li>✓ Everything in Free</li>
            </ul>
          </div>
          <Button className="w-full bg-white text-black hover:bg-zinc-200 font-bold">
            Upgrade to Hosting — $15/mo
          </Button>
          <p className="text-xs text-zinc-500 text-center">Cancel anytime. Managed by Stripe.</p>
        </CardContent>
      </Card>
    </div>
  );
}
