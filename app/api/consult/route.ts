import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { getConsult, saveConsult } from '@/lib/project-store';
import type { ConsultData, ConsultMessage } from '@/lib/project-types';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function GET(req: NextRequest) {
  const artistId = req.nextUrl.searchParams.get('artistId');
  if (!artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });
  return NextResponse.json(getConsult(artistId));
}

export async function PUT(req: NextRequest) {
  const data = await req.json() as ConsultData;
  if (!data?.artistId) return NextResponse.json({ error: 'artistId required' }, { status: 400 });
  saveConsult(data);
  return NextResponse.json({ success: true });
}

/** POST — send a message to the AI consultant */
export async function POST(req: NextRequest) {
  const { artistId, sessionId, message, artistName } = await req.json() as {
    artistId: string;
    sessionId: string;
    message: string;
    artistName?: string;
  };

  if (!artistId || !sessionId || !message) {
    return NextResponse.json({ error: 'artistId, sessionId and message required' }, { status: 400 });
  }

  const data = getConsult(artistId);
  const session = data.sessions.find((s) => s.id === sessionId);
  if (!session) return NextResponse.json({ error: 'Session not found' }, { status: 404 });

  // Add user message
  const userMsg: ConsultMessage = {
    role: 'user',
    text: message,
    timestamp: new Date().toISOString(),
  };
  session.preScreening.push(userMsg);

  // Build conversation history for Claude
  const history = session.preScreening.map((m) => ({
    role: m.role === 'user' ? 'user' : 'assistant',
    content: m.text,
  })) as { role: 'user' | 'assistant'; content: string }[];

  const systemPrompt = `You are Alex, a friendly and knowledgeable music industry consultant at LinkStage.
You are conducting a pre-screening conversation before a ${session.type} consultation call with ${artistName ?? 'the artist'}.

Your goals:
- For 'initial' calls: learn about their vision, target audience, which platforms they want (web/iOS/Android/all), timeline expectations, budget context, what success looks like
- For 'review' calls: check in on progress, gather feedback on what they've seen so far, clarify any open questions
- For 'final' calls: confirm everything is ready for launch, handle any last-minute concerns, discuss post-launch support

Be warm, professional, and concise. Ask one focused question at a time. Keep responses under 3 sentences unless the artist asks something specific. You have deep knowledge of the music industry, streaming platforms, fan engagement, and app development timelines.`;

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 512,
      system: systemPrompt,
      messages: history,
    });

    const replyText = response.content[0].type === 'text' ? response.content[0].text : 'Thanks for that. Let me know if you have any questions before the call.';

    const consultantMsg: ConsultMessage = {
      role: 'consultant',
      text: replyText,
      timestamp: new Date().toISOString(),
    };
    session.preScreening.push(consultantMsg);
    saveConsult(data);

    return NextResponse.json({ session, reply: replyText });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
