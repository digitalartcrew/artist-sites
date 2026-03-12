import { NextRequest, NextResponse } from 'next/server';
import { generateSiteHtml } from '@/lib/template';
import { getSiteConfig } from '@/lib/supabase';
import { createPagesProject, deployHtml } from '@/lib/cloudflare';
import { supabase } from '@/lib/supabase';
import type { SiteConfig } from '@/lib/types';

export async function POST(req: NextRequest) {
  const { artistId, configOverride } = await req.json() as { artistId: string; configOverride?: Partial<SiteConfig> };
  if (!artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });

  // configOverride allows preview without saving to DB
  let config: SiteConfig | null = configOverride ? configOverride as SiteConfig : await getSiteConfig(artistId);
  if (!config) return NextResponse.json({ error: 'Site config not found' }, { status: 404 });

  const html = generateSiteHtml(config);

  // Attempt Cloudflare deploy (gracefully skip if env vars not set)
  let deployedUrl = `/${config.slug}`;
  if (process.env.CLOUDFLARE_API_TOKEN) {
    try {
      await createPagesProject(config.slug).catch(() => {}); // no-op if exists
      deployedUrl = await deployHtml(config.slug, html);
    } catch (err) {
      console.warn('[generate] Cloudflare deploy failed:', err);
    }
  }

  // Update deployment record (skip for preview/configOverride calls)
  if (!configOverride) {
    try {
      await supabase.from('deployments').upsert(
        { artist_id: artistId, subdomain: config.slug, status: 'deployed', deployed_at: new Date().toISOString() },
        { onConflict: 'artist_id' },
      );
    } catch (err) {
      console.warn('[generate] Supabase upsert failed:', err);
    }
  }

  return NextResponse.json({ success: true, url: deployedUrl, html });
}
