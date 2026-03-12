import { NextRequest, NextResponse } from 'next/server';
import { supabase, upsertSiteConfig } from '@/lib/supabase';
import type { SiteConfig } from '@/lib/types';

/** GET /api/sites?artistId=xxx — fetch config */
export async function GET(req: NextRequest) {
  const artistId = req.nextUrl.searchParams.get('artistId');
  if (!artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });

  const { data, error } = await supabase
    .from('site_configs')
    .select('*')
    .eq('artist_id', artistId)
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 404 });
  return NextResponse.json(data);
}

/** PUT /api/sites — save config */
export async function PUT(req: NextRequest) {
  const { artistId, config } = await req.json() as { artistId: string; config: Partial<SiteConfig> };
  if (!artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });

  await upsertSiteConfig(artistId, config);
  return NextResponse.json({ success: true });
}
