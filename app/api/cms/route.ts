import { NextRequest, NextResponse } from 'next/server';
import { getCmsData, saveCmsData } from '@/lib/cms-store';
import type { CmsData } from '@/lib/cms-types';

/** GET /api/cms?artistId=ric-jilla-test */
export async function GET(req: NextRequest) {
  const artistId = req.nextUrl.searchParams.get('artistId');
  if (!artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });

  const data = getCmsData(artistId);
  if (!data) return NextResponse.json({ error: 'No CMS data found' }, { status: 404 });
  return NextResponse.json(data);
}

/** PUT /api/cms — save full CMS data */
export async function PUT(req: NextRequest) {
  const data = await req.json() as CmsData;
  if (!data?.artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });

  saveCmsData(data);
  return NextResponse.json({ success: true, updatedAt: data.updatedAt });
}
