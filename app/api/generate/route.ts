import { NextRequest, NextResponse } from 'next/server';
import { generateSiteHtml } from '@/lib/template';
import { getConfig } from '@/lib/store';
import type { SiteConfig } from '@/lib/types';

export async function POST(req: NextRequest) {
  const { artistId, configOverride } = await req.json() as { artistId: string; configOverride?: Partial<SiteConfig> };
  if (!artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });

  const config: SiteConfig | null = configOverride
    ? configOverride as SiteConfig
    : getConfig(artistId);
  if (!config) return NextResponse.json({ error: 'Site config not found' }, { status: 404 });

  const html = generateSiteHtml(config);

  // The live public page is always available at /{slug} via the Next.js route.
  const deployedUrl = `/${config.slug}`;

  return NextResponse.json({ success: true, url: deployedUrl, html });
}
