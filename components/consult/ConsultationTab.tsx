'use client';
import { useEffect, useRef, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Loader2, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import type { ConsultData, ConsultSession, ConsultType } from '@/lib/project-types';

const CALL_CONFIG: Record<ConsultType, { label: string; description: string; color: string }> = {
  initial: {
    label: 'Initial Call',
    description: 'Kick-off session to discuss your vision, platforms, and timeline.',
    color: 'text-blue-400',
  },
  review: {
    label: 'Review Call',
    description: 'Progress check-in — demo of what\'s been built so far.',
    color: 'text-purple-400',
  },
  final: {
    label: 'Final Call',
    description: 'Sign-off before launch. Last chance to request changes.',
    color: 'text-green-400',
  },
};

const INTRO_MESSAGES: Record<ConsultType, string> = {
  initial: "Hey! I'm Alex, your LinkStage consultant. Before our initial call I'd love to learn more about your vision. Which platforms are you most excited to launch on — website, iOS, Android, or all three?",
  review:  "Welcome back! I'm Alex. Before our review call, let's make sure we're aligned. How are you feeling about the progress so far? Any specific areas you'd like us to focus on during the demo?",
  final:   "Hey! I'm Alex. We're almost at the finish line — before our final call, is there anything you're still unsure about or any last-minute changes you'd like to discuss before we go live?",
};

function ConsultCard({
  session,
  artistName,
  artistId,
  onUpdate,
}: {
  session: ConsultSession;
  artistName: string;
  artistId: string;
  onUpdate: (s: ConsultSession) => void;
}) {
  const cfg = CALL_CONFIG[session.type];
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [typing, setTyping] = useState(false);
  const [scheduleDate, setScheduleDate] = useState(session.scheduledAt?.slice(0, 16) ?? '');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialise with intro message if empty
  const messages = session.preScreening.length === 0
    ? [{ role: 'consultant' as const, text: INTRO_MESSAGES[session.type], timestamp: '' }]
    : session.preScreening;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function send() {
    if (!message.trim()) return;
    setSending(true);
    setTyping(true);
    const res = await fetch('/api/consult', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ artistId, sessionId: session.id, message: message.trim(), artistName }),
    });
    setMessage('');
    setSending(false);
    setTyping(false);
    if (res.ok) {
      const { session: updated } = await res.json() as { session: ConsultSession; reply: string };
      onUpdate(updated);
    } else {
      toast.error('Failed to send message');
    }
  }

  async function schedule() {
    if (!scheduleDate) return;
    const updated: ConsultSession = { ...session, status: 'scheduled', scheduledAt: new Date(scheduleDate).toISOString() };
    onUpdate(updated);
    // persist
    toast.success(`${cfg.label} scheduled`);
  }

  return (
    <Card className="bg-zinc-900 border-zinc-800">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <CardTitle className={`text-sm font-black ${cfg.color}`}>{cfg.label}</CardTitle>
            <p className="text-xs text-zinc-500 mt-0.5">{cfg.description}</p>
          </div>
          {session.status === 'pending_booking' && (
            <span className="text-xs px-2 py-0.5 rounded-full border border-zinc-700 bg-zinc-800 text-zinc-400 font-semibold">
              Pending Booking
            </span>
          )}
          {session.status === 'scheduled' && (
            <span className="text-xs px-2 py-0.5 rounded-full border border-blue-800 bg-blue-900/30 text-blue-400 font-semibold flex items-center gap-1">
              <Clock size={10} /> Scheduled
            </span>
          )}
          {session.status === 'completed' && (
            <span className="text-xs px-2 py-0.5 rounded-full border border-green-800 bg-green-900/30 text-green-400 font-semibold flex items-center gap-1">
              <CheckCircle2 size={10} /> Completed
            </span>
          )}
        </div>

        {/* Scheduling */}
        {session.status !== 'completed' && (
          <div className="mt-3 p-3 rounded-lg bg-zinc-800 space-y-2">
            <p className="text-xs text-zinc-400 font-semibold uppercase tracking-wider flex items-center gap-1">
              <Calendar size={11} />
              {session.status === 'scheduled' ? 'Scheduled For' : 'Book This Call'}
            </p>
            <div className="flex gap-2">
              <input
                type="datetime-local"
                className="flex-1 bg-zinc-900 border border-zinc-700 rounded px-3 py-2 text-sm text-white outline-none focus:border-zinc-500 [color-scheme:dark]"
                value={scheduleDate}
                onChange={(e) => setScheduleDate(e.target.value)}
              />
              <Button size="sm" onClick={schedule} className="bg-white text-black hover:bg-zinc-200 font-bold shrink-0">
                {session.status === 'scheduled' ? 'Update' : 'Schedule'}
              </Button>
            </div>
            {session.status === 'scheduled' && session.scheduledAt && (
              <p className="text-xs text-blue-400">
                Call booked for {new Date(session.scheduledAt).toLocaleString()}
              </p>
            )}
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Chat */}
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-2">
            Pre-Call Chat with Alex
          </p>
          <div className="bg-zinc-800 rounded-lg p-3 h-52 overflow-y-auto space-y-3 flex flex-col">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-white text-black'
                    : 'bg-zinc-700 text-zinc-200'
                }`}>
                  {msg.role === 'consultant' && (
                    <span className="block text-[10px] font-bold text-zinc-400 mb-0.5 uppercase tracking-wider">Alex · LinkStage</span>
                  )}
                  {msg.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-zinc-700 rounded-xl px-4 py-3 flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <input
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-zinc-500"
            placeholder="Message Alex…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send()}
            disabled={sending}
          />
          <Button
            size="sm"
            onClick={send}
            disabled={sending || !message.trim()}
            className="bg-white text-black hover:bg-zinc-200 shrink-0"
          >
            {sending ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ConsultationTab({
  artistId,
  session: authSession,
}: {
  artistId: string;
  session: { name: string };
}) {
  const [data, setData] = useState<ConsultData | null>(null);

  useEffect(() => {
    fetch(`/api/consult?artistId=${artistId}`)
      .then((r) => r.json())
      .then(setData);
  }, [artistId]);

  async function updateSession(updated: ConsultSession) {
    if (!data) return;
    const newData: ConsultData = {
      ...data,
      sessions: data.sessions.map((s) => (s.id === updated.id ? updated : s)),
      updatedAt: new Date().toISOString(),
    };
    setData(newData);
    await fetch('/api/consult', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newData),
    });
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="animate-spin text-zinc-500" size={24} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-black text-white text-sm uppercase tracking-wider">Your Consultation Calls</h3>
        <p className="text-xs text-zinc-500 mt-0.5">
          Three milestone calls with your LinkStage consultant, Alex. Chat below to prepare for each one.
        </p>
      </div>
      {data.sessions.map((s) => (
        <ConsultCard
          key={s.id}
          session={s}
          artistName={authSession.name}
          artistId={artistId}
          onUpdate={updateSession}
        />
      ))}
    </div>
  );
}
