import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';

// Maps artist slugs to their pre-built HTML files on disk.
// These are the real artist sites already built in sibling workspace folders.
const SLUG_TO_FILE: Record<string, string> = {
  'preacher-bishop': '/Users/donteburney/Workspace/preacher-bishop/index.html',
  'valentino':       '/Users/donteburney/Workspace/valentino/index.html',
  'rich-and-loyal':  '/Users/donteburney/Workspace/rich-and-loyal/index.html',
};

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get('slug') ?? '';
  const filePath = SLUG_TO_FILE[slug];

  if (filePath && fs.existsSync(filePath)) {
    const html = fs.readFileSync(filePath, 'utf-8');
    return new NextResponse(html, {
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  return NextResponse.json({ error: 'No preview file found for slug: ' + slug }, { status: 404 });
}
