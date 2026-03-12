import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const { name, accentColor, fontChoice } = await req.json() as {
    name: string;
    accentColor: string;
    fontChoice: 'oswald' | 'bebas';
  };

  if (!name) return NextResponse.json({ error: 'name required' }, { status: 400 });
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: 'ANTHROPIC_API_KEY not set' }, { status: 500 });
  }

  const font = fontChoice === 'bebas' ? 'Bebas Neue' : 'Oswald';

  const prompt = `Create a minimal, bold SVG logo for a music artist named "${name}".

Requirements:
- SVG viewBox="0 0 300 100", no width/height attributes
- Use the font family "${font}" (assume it's available)
- Primary color: ${accentColor}
- Background: transparent
- The logo should be clean, modern, and work on a dark background
- Can include the full name as stylized text, an abbreviation/monogram, or a simple geometric mark with the name
- No more than 3 elements — keep it sharp and minimal
- Use letter-spacing, font-weight 900, and uppercase text

Return ONLY the raw SVG markup — nothing else, no markdown, no explanation.`;

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    });

    const content = response.content[0];
    if (content.type !== 'text') throw new Error('Unexpected response type');

    // Strip any accidental markdown fences
    const svgText = content.text
      .replace(/^```(?:svg|xml|html)?\n?/i, '')
      .replace(/\n?```$/i, '')
      .trim();

    if (!svgText.startsWith('<svg')) {
      return NextResponse.json({ error: 'Claude did not return valid SVG' }, { status: 500 });
    }

    // Convert to data URL for use as src
    const svgDataUrl = `data:image/svg+xml;base64,${Buffer.from(svgText).toString('base64')}`;

    return NextResponse.json({ svgDataUrl });
  } catch (err) {
    console.error('[logo] Claude error:', err);
    return NextResponse.json({ error: 'Logo generation failed' }, { status: 500 });
  }
}
