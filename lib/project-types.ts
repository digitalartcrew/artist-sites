// ── Project Pipeline ──────────────────────────────────────────────────────────
export type StageStatus = 'pending' | 'in_progress' | 'complete' | 'awaiting_review';

export interface ProjectStage {
  id: string;
  label: string;
  description: string;
  status: StageStatus;
  completedAt?: string;
  notes?: string;
}

export const DEFAULT_STAGES: ProjectStage[] = [
  { id: 'payment',    label: 'Payment',             description: 'Purchase confirmed',                       status: 'complete' },
  { id: 'consult_1',  label: 'Initial Call',         description: 'Kick-off with your LinkStage consultant',  status: 'in_progress' },
  { id: 'design',     label: 'Design Generation',    description: 'AI designs for web, iOS & Android',        status: 'pending' },
  { id: 'dev_review', label: 'Developer Review',     description: 'LinkStage team reviews & finalises design', status: 'pending' },
  { id: 'build',      label: 'Development',          description: 'Code generated and builds compiled',       status: 'pending' },
  { id: 'consult_2',  label: 'Review Call',          description: 'Progress demo with your consultant',       status: 'pending' },
  { id: 'testing',    label: 'Testing',              description: 'TestFlight / Play Store internal track',   status: 'pending' },
  { id: 'consult_3',  label: 'Final Call',           description: 'Sign-off before launch',                   status: 'pending' },
  { id: 'launch',     label: 'Launch',               description: 'App Store, Play Store & web live',         status: 'pending' },
];

export interface ProjectData {
  artistId: string;
  stages: ProjectStage[];
  lastUpdated: string;
}

// ── App Builds ────────────────────────────────────────────────────────────────
export type BuildStatus = 'not_started' | 'in_development' | 'testing' | 'submitted' | 'live';

export interface PlatformBuild {
  enabled: boolean;
  testLink?: string;
  storeLink?: string;
  status: BuildStatus;
  bundleId?: string;
}

export interface AppBuilds {
  artistId: string;
  ios: PlatformBuild;
  android: PlatformBuild;
  updatedAt: string;
}

// ── Design Studio ─────────────────────────────────────────────────────────────
export type DesignPlatform = 'web' | 'ios' | 'android';
export type DesignStatus = 'idle' | 'generating' | 'ready' | 'modified' | 'submitted' | 'approved';

export interface DesignFrame {
  platform: DesignPlatform;
  description: string;
  colorPalette: string[];
  typography: string;
  keyScreens: string[];
  layoutStyle: string;
  notes?: string;
}

export interface DesignSession {
  artistId: string;
  status: DesignStatus;
  frames: DesignFrame[];
  userModifications?: string;
  developerFeedback?: string;
  generatedAt?: string;
  submittedAt?: string;
  updatedAt: string;
}

// ── Consultations ─────────────────────────────────────────────────────────────
export type ConsultType = 'initial' | 'review' | 'final';
export type ConsultStatus = 'pending_booking' | 'scheduled' | 'completed';

export interface ConsultMessage {
  role: 'user' | 'consultant';
  text: string;
  timestamp: string;
}

export interface ConsultSession {
  id: string;
  type: ConsultType;
  status: ConsultStatus;
  scheduledAt?: string;
  completedAt?: string;
  preScreening: ConsultMessage[];
  notes?: string;
}

export interface ConsultData {
  artistId: string;
  sessions: ConsultSession[];
  updatedAt: string;
}
