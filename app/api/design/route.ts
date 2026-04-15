import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { getDesign, saveDesign } from '@/lib/project-store';
import type { DesignSession, DesignFrame } from '@/lib/project-types';
import type { SiteConfig } from '@/lib/types';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function GET(req: NextRequest) {
  const artistId = req.nextUrl.searchParams.get('artistId');
  if (!artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });
  return NextResponse.json(getDesign(artistId));
}

export async function PUT(req: NextRequest) {
  const data = await req.json() as DesignSession;
  if (!data?.artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });
  saveDesign(data);
  return NextResponse.json({ success: true });
}

export async function POST(req: NextRequest) {
  const { artistId, config } = await req.json() as { artistId: string; config: Partial<SiteConfig> };
  if (!artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });

  // Mark as generating
  const session = getDesign(artistId);
  session.status = 'generating';
  saveDesign(session);

  const prompt = `You are a world-class UI/UX designer. Generate a complete design specification for a music artist fan app.

Artist details:
- Name: ${config.name ?? 'Unknown Artist'}
- Genre: ${config.genre ?? 'Music'}
- Location: ${config.location ?? ''}
- Bio: ${config.bio ?? ''}
- Brand accent color: ${config.accentColor ?? '#CCFF00'}
- Secondary color: ${config.secondaryColor ?? '#ffffff'}
- Font style: ${config.fontChoice ?? 'oswald'}

Create premium, luxurious, artist-forward designs that feel exclusive and match the artist's brand perfectly.

Return ONLY valid JSON with this exact shape (no markdown, no explanation):
{
  "frames": [
    {
      "platform": "web",
      "description": "2-3 sentence description of the overall web design aesthetic and feel",
      "colorPalette": ["#hex1", "#hex2", "#hex3", "#hex4"],
      "typography": "Heading font + body font description",
      "keyScreens": ["Home", "Music", "Store", "Blog", "Contact"],
      "layoutStyle": "Description of layout approach (e.g. editorial grid, full-bleed hero, etc.)"
    },
    {
      "platform": "ios",
      "description": "...",
      "colorPalette": ["#hex1", "#hex2", "#hex3", "#hex4"],
      "typography": "...",
      "keyScreens": ["Home Feed", "Music Player", "Vault", "Store", "Live"],
      "layoutStyle": "..."
    },
    {
      "platform": "android",
      "description": "...",
      "colorPalette": ["#hex1", "#hex2", "#hex3", "#hex4"],
      "typography": "...",
      "keyScreens": ["Home Feed", "Music Player", "Vault", "Store", "Live"],
      "layoutStyle": "..."
    }
  ]
}`;

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    const jsonText = text.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();
    const parsed = JSON.parse(jsonText) as { frames: DesignFrame[] };

    const updated: DesignSession = {
      ...session,
      status: 'ready',
      frames: parsed.frames,
      generatedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveDesign(updated);
    return NextResponse.json(updated);
  } catch (err) {
    const failed: DesignSession = { ...session, status: 'idle', updatedAt: new Date().toISOString() };
    saveDesign(failed);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
