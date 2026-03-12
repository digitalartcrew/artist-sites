'use client';
import { useState, useTransition } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import type { SiteConfig, UpdateDiff } from '@/lib/types';
import { upsertSiteConfig } from '@/lib/supabase';

interface Props {
  artistId: string;
  onAccepted: (config: SiteConfig) => void;
}

export default function UpdatePrompt({ artistId, onAccepted }: Props) {
  const [prompt, setPrompt]           = useState('');
  const [pending, startTransition]    = useTransition();
  const [diffs, setDiffs]             = useState<UpdateDiff[] | null>(null);
  const [summary, setSummary]         = useState('');
  const [proposed, setProposed]       = useState<SiteConfig | null>(null);

  const handleSubmit = () => {
    if (!prompt.trim()) return;
    startTransition(async () => {
      const res = await fetch('/api/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ artistId, prompt }),
      });
      if (!res.ok) {
        toast.error('Update failed — try again');
        return;
      }
      const data = await res.json() as { updatedConfig: SiteConfig; diffs: UpdateDiff[]; summary: string };
      setDiffs(data.diffs);
      setSummary(data.summary);
      setProposed(data.updatedConfig);
    });
  };

  const handleAccept = () => {
    if (!proposed) return;
    startTransition(async () => {
      const res = await fetch('/api/sites', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ artistId, config: proposed }),
      });
      if (res.ok) {
        toast.success('Changes applied');
        onAccepted(proposed);
        reset();
      } else {
        toast.error('Failed to save changes');
      }
    });
  };

  const reset = () => {
    setPrompt('');
    setDiffs(null);
    setSummary('');
    setProposed(null);
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold mb-1">Update Your Site</h3>
        <p className="text-xs text-muted-foreground mb-3">
          Describe what you'd like to change in plain English. Review the changes before saving.
        </p>
        <Textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="e.g. Update my bio to say I dropped my debut album in 2025 and I'm based in Atlanta"
          rows={3}
          onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit(); }}
        />
        <Button
          className="w-full mt-2"
          onClick={handleSubmit}
          disabled={pending || !prompt.trim()}
        >
          {pending ? 'Thinking…' : 'Preview Changes'}
        </Button>
      </div>

      {diffs && (
        <>
          <Separator />
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">{summary}</p>
              <Badge variant={diffs.length > 0 ? 'default' : 'secondary'}>
                {diffs.length} change{diffs.length !== 1 ? 's' : ''}
              </Badge>
            </div>

            {diffs.length === 0 && (
              <p className="text-xs text-muted-foreground">No changes were detected.</p>
            )}

            {diffs.map(d => (
              <div key={d.field} className="rounded-lg border border-border overflow-hidden text-xs">
                <div className="bg-muted px-3 py-1.5 font-semibold text-muted-foreground">{d.label}</div>
                <div className="grid grid-cols-2 divide-x divide-border">
                  <div className="px-3 py-2 bg-red-950/30 text-red-300 break-words whitespace-pre-wrap">
                    <span className="text-red-500 font-bold mr-1">−</span>{d.oldValue || '(empty)'}
                  </div>
                  <div className="px-3 py-2 bg-green-950/30 text-green-300 break-words whitespace-pre-wrap">
                    <span className="text-green-500 font-bold mr-1">+</span>{d.newValue || '(empty)'}
                  </div>
                </div>
              </div>
            ))}

            <div className="flex gap-2 pt-1">
              <Button
                className="flex-1 bg-green-600 hover:bg-green-500"
                onClick={handleAccept}
                disabled={pending || diffs.length === 0}
              >
                Accept Changes
              </Button>
              <Button variant="outline" className="flex-1" onClick={reset} disabled={pending}>
                Revert
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
