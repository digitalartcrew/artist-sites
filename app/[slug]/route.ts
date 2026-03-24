import { NextRequest, NextResponse } from 'next/server';
import { generateSiteHtml } from '@/lib/template';
import { getConfigBySlug } from '@/lib/store';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const config = getConfigBySlug(slug);

  if (!config) {
    return new NextResponse(
      `<!DOCTYPE html><html><body style="font-family:sans-serif;text-align:center;padding:4rem;color:#fff;background:#050505">
        <h1 style="color:#C41E3A">404</h1>
        <p>No artist found at <strong>/${slug}</strong></p>
        <a href="/" style="color:#C41E3A">← Home</a>
      </body></html>`,
      { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    );
  }

  const html = generateSiteHtml(config);
  return new NextResponse(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
