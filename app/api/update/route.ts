import { NextRequest, NextResponse } from 'next/server';
import { processUpdatePrompt } from '@/lib/claude';
import { getSiteConfig, saveConfigHistory } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  const { artistId, prompt } = await req.json() as { artistId: string; prompt: string };
  if (!artistId || !prompt) {
    return NextResponse.json({ error: 'artistId and prompt required' }, { status: 400 });
  }

  const current = await getSiteConfig(artistId);
  if (!current) return NextResponse.json({ error: 'Site config not found' }, { status: 404 });

  // Save snapshot before update (for revert)
  await saveConfigHistory(artistId, current, prompt);

  const result = await processUpdatePrompt(current, prompt);
  return NextResponse.json(result);
}
