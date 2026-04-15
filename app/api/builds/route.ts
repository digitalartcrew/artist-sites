import { NextRequest, NextResponse } from 'next/server';
import { getBuilds, saveBuilds } from '@/lib/project-store';
import type { AppBuilds } from '@/lib/project-types';

export async function GET(req: NextRequest) {
  const artistId = req.nextUrl.searchParams.get('artistId');
  if (!artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });
  return NextResponse.json(getBuilds(artistId));
}

export async function PUT(req: NextRequest) {
  const data = await req.json() as AppBuilds;
  if (!data?.artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });
  saveBuilds(data);
  return NextResponse.json({ success: true });
}
