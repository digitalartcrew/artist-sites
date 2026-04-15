import { NextRequest, NextResponse } from 'next/server';
import { getProject, saveProject } from '@/lib/project-store';
import type { ProjectData } from '@/lib/project-types';

export async function GET(req: NextRequest) {
  const artistId = req.nextUrl.searchParams.get('artistId');
  if (!artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });
  return NextResponse.json(getProject(artistId));
}

export async function PUT(req: NextRequest) {
  const data = await req.json() as ProjectData;
  if (!data?.artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });
  saveProject(data);
  return NextResponse.json({ success: true });
}
