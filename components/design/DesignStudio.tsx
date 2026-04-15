'use client';
import { useEffect, useState } from 'react';
import { Sparkles, Monitor, Smartphone, Tablet, CheckCircle2, Loader2, RefreshCw, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import type { DesignSession, DesignFrame, DesignPlatform } from '@/lib/project-types';
import type { SiteConfig } from '@/lib/types';

const PLATFORM_ICON: Record<DesignPlatform, React.ReactNode> = {
  web:     <Monitor size={16} />,
  ios:     <Smartphone size={16} />,
  android: <Tablet size={16} />,
};

const PLATFORM_LABEL: Record<DesignPlatform, string> = {
  web: 'Website', ios: 'iOS App', android: 'Android App',
};

const GENERATION_STEPS = [
  'Analysing brand colors…',
  'Crafting typography…',
  'Laying out key screens…',
  'Finalising specifications…',
];

function FrameCard({
  frame,
  onNotesChange,
}: {
  frame: DesignFrame;
  onNotesChange: (notes: string) => void;
}) {
  return (
    <Card className="bg-zinc-800 border-zinc-700 flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <span className="text-zinc-400">{PLATFORM_ICON[frame.platform]}</span>
          <CardTitle className="text-sm font-black uppercase tracking-wider">
            {PLATFORM_LABEL[frame.platform]}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 flex-1">
        {/* Color palette */}
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-2">Color Palette</p>
          <div className="flex gap-2">
            {frame.colorPalette.map((hex, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div
                  className="w-8 h-8 rounded-md border border-zinc-600"
                  style={{ backgroundColor: hex }}
                  title={hex}
                />
                <span className="text-[10px] text-zinc-600 font-mono">{hex}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1">Typography</p>
          <p className="text-sm text-zinc-300">{frame.typography}</p>
        </div>

        {/* Layout */}
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1">Layout Style</p>
          <p className="text-sm text-zinc-300">{frame.layoutStyle}</p>
        </div>

        {/* Key screens */}
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-2">Key Screens</p>
          <div className="flex flex-wrap gap-1">
            {frame.keyScreens.map((screen) => (
              <span
                key={screen}
                className="text-xs bg-zinc-700 text-zinc-300 px-2 py-0.5 rounded-full border border-zinc-600"
              >
                {screen}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1">Design Vision</p>
          <p className="text-sm text-zinc-400 leading-relaxed">{frame.description}</p>
        </div>

        {/* Notes */}
        <div className="mt-auto pt-2">
          <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1">Your Notes / Requests</p>
          <textarea
            className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-zinc-500 resize-none transition-colors"
            rows={3}
            placeholder="Any changes you'd like for this platform…"
            value={frame.notes ?? ''}
            onChange={(e) => onNotesChange(e.target.value)}
          />
        </div>
      </CardContent>
    </Card>
  );
}

export default function DesignStudio({
  artistId,
  config,
}: {
  artistId: string;
  config: Partial<SiteConfig>;
}) {
  const [session, setSession] = useState<DesignSession | null>(null);
  const [step, setStep] = useState(0);
  const [modifications, setModifications] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/design?artistId=${artistId}`)
      .then((r) => r.json())
      .then((s: DesignSession) => {
        setSession(s);
        setModifications(s.userModifications ?? '');
      });
  }, [artistId]);

  // Animate generation steps
  useEffect(() => {
    if (session?.status !== 'generating') return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % GENERATION_STEPS.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [session?.status]);

  async function generate() {
    setSession((prev) => prev ? { ...prev, status: 'generating' } : prev);
    setStep(0);
    const res = await fetch('/api/design', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ artistId, config }),
    });
    if (res.ok) {
      const updated = await res.json() as DesignSession;
      setSession(updated);
      toast.success('Designs generated');
    } else {
      setSession((prev) => prev ? { ...prev, status: 'idle' } : prev);
      toast.error('Generation failed — please try again');
    }
  }

  async function submitForReview() {
    if (!session) return;
    setSubmitting(true);
    const updated: DesignSession = {
      ...session,
      status: 'submitted',
      userModifications: modifications,
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await fetch('/api/design', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });
    setSession(updated);
    setSubmitting(false);
    toast.success('Designs submitted for developer review');
  }

  function updateFrameNotes(platform: DesignPlatform, notes: string) {
    if (!session) return;
    setSession({
      ...session,
      status: 'modified',
      frames: session.frames.map((f) => f.platform === platform ? { ...f, notes } : f),
    });
  }

  if (!session) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="animate-spin text-zinc-500" size={24} />
      </div>
    );
  }

  // ── Idle ──────────────────────────────────────────────────────────────────
  if (session.status === 'idle') {
    return (
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-10 flex flex-col items-center text-center gap-6">
          <div className="flex items-center gap-4 text-zinc-500">
            <Monitor size={28} />
            <Smartphone size={28} />
            <Tablet size={28} />
          </div>
          <div>
            <h3 className="text-xl font-black uppercase tracking-wider text-white mb-2">Generate Your Designs</h3>
            <p className="text-sm text-zinc-400 max-w-md">
              Our AI designer will create a complete visual specification for your website, iOS app, and Android app — using your brand colors, typography, and style.
            </p>
          </div>
          <Button
            onClick={generate}
            className="bg-white text-black hover:bg-zinc-200 font-bold px-8 gap-2"
          >
            <Sparkles size={16} />
            Generate Designs
          </Button>
          <p className="text-xs text-zinc-600">Powered by Claude AI · Takes about 15 seconds</p>
        </CardContent>
      </Card>
    );
  }

  // ── Generating ────────────────────────────────────────────────────────────
  if (session.status === 'generating') {
    return (
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-10 flex flex-col items-center text-center gap-6">
          <Loader2 size={36} className="animate-spin text-white" />
          <div>
            <h3 className="text-xl font-black uppercase tracking-wider text-white mb-2">Designing for all platforms…</h3>
            <p className="text-sm text-zinc-400 transition-all duration-500">{GENERATION_STEPS[step]}</p>
          </div>
          <div className="flex gap-2">
            {GENERATION_STEPS.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${i === step ? 'bg-white' : 'bg-zinc-700'}`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  // ── Submitted / Approved ──────────────────────────────────────────────────
  if (session.status === 'submitted' || session.status === 'approved') {
    return (
      <div className="space-y-4">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6 flex items-center gap-4">
            <CheckCircle2 size={28} className="text-green-400 shrink-0" />
            <div>
              <p className="font-black text-white">
                {session.status === 'approved' ? 'Designs Approved' : 'Designs Submitted for Review'}
              </p>
              <p className="text-sm text-zinc-400">
                {session.status === 'approved'
                  ? 'Your LinkStage developer has approved the designs. Development begins next.'
                  : `Submitted ${session.submittedAt ? new Date(session.submittedAt).toLocaleDateString() : ''}. Your LinkStage developer will review within 24 hours.`}
              </p>
            </div>
          </CardContent>
        </Card>
        {/* Show frames read-only */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {session.frames.map((frame) => (
            <FrameCard key={frame.platform} frame={frame} onNotesChange={() => {}} />
          ))}
        </div>
        <Button
          variant="outline"
          onClick={generate}
          className="border-zinc-700 text-zinc-300 gap-2"
        >
          <RefreshCw size={14} /> Regenerate All Designs
        </Button>
      </div>
    );
  }

  // ── Ready / Modified ──────────────────────────────────────────────────────
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-black text-white text-sm uppercase tracking-wider">Your Design Specifications</h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            Generated {session.generatedAt ? new Date(session.generatedAt).toLocaleDateString() : ''}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={generate}
          className="border-zinc-700 text-zinc-400 gap-2"
        >
          <RefreshCw size={12} /> Regenerate
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {session.frames.map((frame) => (
          <FrameCard
            key={frame.platform}
            frame={frame}
            onNotesChange={(notes) => updateFrameNotes(frame.platform, notes)}
          />
        ))}
      </div>

      {/* Global modifications */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-5 space-y-3">
          <p className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Overall Modification Requests</p>
          <textarea
            className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-zinc-500 resize-none"
            rows={3}
            placeholder="Any global changes across all platforms (e.g. 'make it darker', 'add more gold accents', 'the font feels too light')…"
            value={modifications}
            onChange={(e) => setModifications(e.target.value)}
          />
          <Button
            onClick={submitForReview}
            disabled={submitting}
            className="bg-white text-black hover:bg-zinc-200 font-bold gap-2 w-full"
          >
            <Send size={14} />
            {submitting ? 'Submitting…' : 'Submit for Developer Review'}
          </Button>
          <p className="text-xs text-zinc-600 text-center">
            A LinkStage developer will review your designs and modifications within 24 hours.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
