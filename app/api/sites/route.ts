import { NextRequest, NextResponse } from 'next/server';
import { getConfig, setConfig } from '@/lib/store';
import type { SiteConfig } from '@/lib/types';

/** GET /api/sites?artistId=xxx — fetch config */
export async function GET(req: NextRequest) {
  const artistId = req.nextUrl.searchParams.get('artistId');
  if (!artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });

  const config = getConfig(artistId);
  if (!config) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(config);
}

/** PUT /api/sites — save config */
export async function PUT(req: NextRequest) {
  const { artistId, config } = await req.json() as { artistId: string; config: Partial<SiteConfig> };
  if (!artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });

  setConfig(artistId, config);
  return NextResponse.json({ success: true });
}
