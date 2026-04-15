import fs from 'fs';
import path from 'path';
import type {
  ProjectData, AppBuilds, DesignSession, ConsultData,
} from './project-types';
import { DEFAULT_STAGES } from './project-types';

const DATA_DIR = path.join(process.cwd(), 'data');

function ensure() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function read<T>(file: string): T | null {
  ensure();
  try {
    return JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf-8')) as T;
  } catch {
    return null;
  }
}

function write(file: string, data: unknown) {
  ensure();
  fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 2));
}

// ── Project ───────────────────────────────────────────────────────────────────
export function getProject(artistId: string): ProjectData {
  return read<ProjectData>(`project-${artistId}.json`) ?? {
    artistId,
    stages: DEFAULT_STAGES.map((s) => ({ ...s })),
    lastUpdated: new Date().toISOString(),
  };
}
export function saveProject(data: ProjectData) {
  data.lastUpdated = new Date().toISOString();
  write(`project-${data.artistId}.json`, data);
}

// ── Builds ────────────────────────────────────────────────────────────────────
export function getBuilds(artistId: string): AppBuilds {
  return read<AppBuilds>(`builds-${artistId}.json`) ?? {
    artistId,
    ios:     { enabled: false, status: 'not_started' },
    android: { enabled: false, status: 'not_started' },
    updatedAt: new Date().toISOString(),
  };
}
export function saveBuilds(data: AppBuilds) {
  data.updatedAt = new Date().toISOString();
  write(`builds-${data.artistId}.json`, data);
}

// ── Design ────────────────────────────────────────────────────────────────────
export function getDesign(artistId: string): DesignSession {
  return read<DesignSession>(`design-${artistId}.json`) ?? {
    artistId,
    status: 'idle',
    frames: [],
    updatedAt: new Date().toISOString(),
  };
}
export function saveDesign(data: DesignSession) {
  data.updatedAt = new Date().toISOString();
  write(`design-${data.artistId}.json`, data);
}

// ── Consult ───────────────────────────────────────────────────────────────────
export function getConsult(artistId: string): ConsultData {
  return read<ConsultData>(`consult-${artistId}.json`) ?? {
    artistId,
    sessions: [
      { id: 'c1', type: 'initial', status: 'pending_booking', preScreening: [] },
      { id: 'c2', type: 'review',  status: 'pending_booking', preScreening: [] },
      { id: 'c3', type: 'final',   status: 'pending_booking', preScreening: [] },
    ],
    updatedAt: new Date().toISOString(),
  };
}
export function saveConsult(data: ConsultData) {
  data.updatedAt = new Date().toISOString();
  write(`consult-${data.artistId}.json`, data);
}
