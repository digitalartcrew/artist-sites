/**
 * Public JSON endpoint consumed by the React Native app.
 * The app calls GET https://linkstage.app/api/app/ric-jilla
 * and uses this data instead of its local mockData.ts.
 */
import { NextRequest, NextResponse } from 'next/server';
import { getCmsDataBySlug } from '@/lib/cms-store';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const data = getCmsDataBySlug(slug);

  if (!data) {
    return NextResponse.json({ error: `No app data found for slug: ${slug}` }, { status: 404 });
  }

  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'no-store', // always fresh for the app
      'Access-Control-Allow-Origin': '*', // allow React Native to fetch
    },
  });
}
