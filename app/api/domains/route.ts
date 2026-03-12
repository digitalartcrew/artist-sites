import { NextRequest, NextResponse } from 'next/server';
import { searchDomains, purchaseDomain, pointToCloudflare } from '@/lib/namecom';
import { addCustomDomain } from '@/lib/cloudflare';
import { supabase } from '@/lib/supabase';

/** GET /api/domains/search?q=artistname — check availability */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q');
  if (!q) return NextResponse.json({ error: 'q required' }, { status: 400 });
  if (!process.env.NAMECOM_USERNAME) {
    return NextResponse.json({ error: 'Domain API not configured' }, { status: 503 });
  }
  const results = await searchDomains(q);
  return NextResponse.json(results);
}

/** POST /api/domains — purchase domain + wire DNS */
export async function POST(req: NextRequest) {
  const { artistId, domain, purchasePrice, slug } =
    await req.json() as { artistId: string; domain: string; purchasePrice: number; slug: string };

  if (!artistId || !domain) {
    return NextResponse.json({ error: 'artistId and domain required' }, { status: 400 });
  }

  // Purchase via Name.com
  await purchaseDomain(domain, purchasePrice);

  // Point DNS to Cloudflare Pages project
  const cfTarget = `${slug}.pages.dev`;
  await pointToCloudflare(domain, cfTarget);

  // Add custom domain to Cloudflare Pages project
  if (process.env.CLOUDFLARE_API_TOKEN) {
    await addCustomDomain(slug, domain).catch(console.warn);
  }

  // Update deployment record
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (supabase.from('deployments') as any)
    .update({ custom_domain: domain })
    .eq('artist_id', artistId);

  return NextResponse.json({ success: true, domain });
}
