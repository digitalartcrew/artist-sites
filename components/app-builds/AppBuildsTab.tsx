'use client';
import { useEffect, useState } from 'react';
import { Apple, Smartphone, Copy, Check, Loader2, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import type { AppBuilds, PlatformBuild, BuildStatus } from '@/lib/project-types';

const STATUS_STYLE: Record<BuildStatus, { label: string; classes: string }> = {
  not_started:    { label: 'Not Started',    classes: 'bg-zinc-800 text-zinc-400 border-zinc-700' },
  in_development: { label: 'In Development', classes: 'bg-yellow-900/40 text-yellow-400 border-yellow-800' },
  testing:        { label: 'Testing',        classes: 'bg-blue-900/40 text-blue-400 border-blue-800' },
  submitted:      { label: 'Submitted',      classes: 'bg-orange-900/40 text-orange-400 border-orange-800' },
  live:           { label: 'Live',           classes: 'bg-green-900/40 text-green-400 border-green-800' },
};

function CopyField({ label, value, placeholder, onChange }: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (v: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  function copy() {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-1">
      <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">{label}</label>
      <div className="flex gap-2">
        <input
          className="flex-1 bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-zinc-500 transition-colors"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {value && (
          <button
            onClick={copy}
            className="px-3 py-2 rounded bg-zinc-700 hover:bg-zinc-600 text-zinc-300 hover:text-white transition-colors"
          >
            {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          </button>
        )}
      </div>
    </div>
  );
}

function PlatformCard({
  platform,
  build,
  onChange,
}: {
  platform: 'ios' | 'android';
  build: PlatformBuild;
  onChange: (updated: PlatformBuild) => void;
}) {
  const isIos = platform === 'ios';
  const statusCfg = STATUS_STYLE[build.status];

  return (
    <Card className={`border-zinc-800 transition-all ${build.enabled ? 'bg-zinc-900' : 'bg-zinc-950 opacity-60'}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isIos
              ? <Apple size={22} className="text-zinc-300" />
              : <Smartphone size={22} className="text-zinc-300" />}
            <div>
              <CardTitle className="text-sm font-black">{isIos ? 'iOS App' : 'Android App'}</CardTitle>
              <p className="text-xs text-zinc-500">{isIos ? 'App Store · TestFlight' : 'Google Play · Internal Track'}</p>
            </div>
          </div>
          {/* Enable toggle */}
          <button
            onClick={() => onChange({ ...build, enabled: !build.enabled })}
            className={`relative w-11 h-6 rounded-full transition-colors ${build.enabled ? 'bg-white' : 'bg-zinc-700'}`}
          >
            <span className={`absolute top-1 w-4 h-4 rounded-full bg-black transition-all ${build.enabled ? 'left-6' : 'left-1'}`} />
          </button>
        </div>
      </CardHeader>

      {build.enabled ? (
        <CardContent className="space-y-4">
          {/* Status */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Build Status</span>
            <select
              className={`text-xs px-2 py-1 rounded border font-semibold bg-transparent cursor-pointer outline-none ${statusCfg.classes}`}
              value={build.status}
              onChange={(e) => onChange({ ...build, status: e.target.value as BuildStatus })}
            >
              {(Object.keys(STATUS_STYLE) as BuildStatus[]).map((s) => (
                <option key={s} value={s} className="bg-zinc-900 text-white">{STATUS_STYLE[s].label}</option>
              ))}
            </select>
          </div>

          <CopyField
            label="Bundle ID"
            value={build.bundleId ?? ''}
            placeholder={isIos ? 'com.artist.app' : 'com.artist.app'}
            onChange={(v) => onChange({ ...build, bundleId: v })}
          />

          <CopyField
            label={isIos ? 'TestFlight Link' : 'Play Store Internal Track Link'}
            value={build.testLink ?? ''}
            placeholder={isIos ? 'https://testflight.apple.com/join/...' : 'https://play.google.com/apps/internaltest/...'}
            onChange={(v) => onChange({ ...build, testLink: v })}
          />

          <CopyField
            label={isIos ? 'App Store Link' : 'Play Store Link'}
            value={build.storeLink ?? ''}
            placeholder={isIos ? 'https://apps.apple.com/app/...' : 'https://play.google.com/store/apps/...'}
            onChange={(v) => onChange({ ...build, storeLink: v })}
          />

          {build.storeLink && (
            <a
              href={build.storeLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <ExternalLink size={12} /> View in {isIos ? 'App Store' : 'Google Play'}
            </a>
          )}
        </CardContent>
      ) : (
        <CardContent>
          <p className="text-sm text-zinc-600">Enable to track this platform's build progress.</p>
        </CardContent>
      )}
    </Card>
  );
}

export default function AppBuildsTab({ artistId }: { artistId: string }) {
  const [builds, setBuilds] = useState<AppBuilds | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/builds?artistId=${artistId}`)
      .then((r) => r.json())
      .then(setBuilds);
  }, [artistId]);

  async function save() {
    if (!builds) return;
    setSaving(true);
    await fetch('/api/builds', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(builds),
    });
    setSaving(false);
    toast.success('Build info saved');
  }

  if (!builds) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="animate-spin text-zinc-500" size={24} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <PlatformCard
          platform="ios"
          build={builds.ios}
          onChange={(updated) => setBuilds({ ...builds, ios: updated })}
        />
        <PlatformCard
          platform="android"
          build={builds.android}
          onChange={(updated) => setBuilds({ ...builds, android: updated })}
        />
      </div>

      <Button
        onClick={save}
        disabled={saving}
        className="bg-white text-black hover:bg-zinc-200 font-bold"
      >
        {saving ? 'Saving…' : 'Save Build Info'}
      </Button>
    </div>
  );
}
