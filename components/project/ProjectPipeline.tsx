'use client';
import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Clock, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ProjectData, StageStatus } from '@/lib/project-types';

const STATUS_CONFIG: Record<StageStatus, { label: string; color: string; icon: React.ReactNode }> = {
  complete:        { label: 'Complete',        color: 'text-green-400',  icon: <CheckCircle2 size={20} className="text-green-400" /> },
  in_progress:     { label: 'In Progress',     color: 'text-yellow-400', icon: <Loader2     size={20} className="text-yellow-400 animate-spin" /> },
  awaiting_review: { label: 'Awaiting Review', color: 'text-orange-400', icon: <Clock       size={20} className="text-orange-400" /> },
  pending:         { label: 'Pending',         color: 'text-zinc-500',   icon: <Circle      size={20} className="text-zinc-600" /> },
};

const BADGE_VARIANT: Record<StageStatus, string> = {
  complete:        'bg-green-900/50 text-green-400 border-green-800',
  in_progress:     'bg-yellow-900/50 text-yellow-400 border-yellow-800',
  awaiting_review: 'bg-orange-900/50 text-orange-400 border-orange-800',
  pending:         'bg-zinc-800 text-zinc-500 border-zinc-700',
};

export default function ProjectPipeline({ artistId }: { artistId: string }) {
  const [project, setProject] = useState<ProjectData | null>(null);

  useEffect(() => {
    fetch(`/api/project?artistId=${artistId}`)
      .then((r) => r.json())
      .then(setProject);
  }, [artistId]);

  if (!project) {
    return (
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="animate-spin text-zinc-500" size={24} />
        </CardContent>
      </Card>
    );
  }

  const completed  = project.stages.filter((s) => s.status === 'complete').length;
  const total      = project.stages.length;
  const pct        = Math.round((completed / total) * 100);

  return (
    <div className="space-y-4">
      {/* Header card */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base font-black tracking-wider uppercase">Your Development Journey</CardTitle>
              <p className="text-xs text-zinc-500 mt-1">
                {completed} of {total} stages complete · Last updated {new Date(project.lastUpdated).toLocaleDateString()}
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-white">{pct}%</span>
              <p className="text-xs text-zinc-500">complete</p>
            </div>
          </div>
          {/* Progress bar */}
          <div className="mt-3 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
        </CardHeader>
      </Card>

      {/* Stage list */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-5">
          <div className="space-y-0">
            {project.stages.map((stage, i) => {
              const cfg = STATUS_CONFIG[stage.status];
              const isLast = i === project.stages.length - 1;
              return (
                <div key={stage.id} className="flex gap-4">
                  {/* Icon + connector */}
                  <div className="flex flex-col items-center">
                    <div className="mt-0.5 shrink-0">{cfg.icon}</div>
                    {!isLast && (
                      <div className={`w-px flex-1 my-1 ${stage.status === 'complete' ? 'bg-green-800' : 'bg-zinc-800'}`} style={{ minHeight: 28 }} />
                    )}
                  </div>
                  {/* Content */}
                  <div className={`pb-6 flex-1 ${isLast ? 'pb-0' : ''}`}>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-sm font-bold ${stage.status === 'pending' ? 'text-zinc-500' : 'text-white'}`}>
                        {stage.label}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${BADGE_VARIANT[stage.status]}`}>
                        {cfg.label}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-0.5">{stage.description}</p>
                    {stage.completedAt && (
                      <p className="text-xs text-green-600 mt-0.5">
                        Completed {new Date(stage.completedAt).toLocaleDateString()}
                      </p>
                    )}
                    {stage.notes && (
                      <p className="text-xs text-zinc-400 mt-1 italic">"{stage.notes}"</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <p className="text-xs text-zinc-600 text-center">
        Stages are updated by your LinkStage development team. Questions? Message Alex in the Consultation tab.
      </p>
    </div>
  );
}
