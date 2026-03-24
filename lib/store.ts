/**
 * Simple file-based config store.
 * Writes to data/configs.json — no external services required.
 * Falls back to DEFAULT_CONFIGS when a record doesn't exist yet.
 */
import fs from 'fs';
import path from 'path';
import type { SiteConfig } from './types';
import { DEFAULT_CONFIGS, CONFIG_BY_SLUG } from './defaults';

const DATA_FILE = path.join(process.cwd(), 'data', 'configs.json');

function read(): Record<string, SiteConfig> {
  try {
    if (!fs.existsSync(DATA_FILE)) return {};
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8')) as Record<string, SiteConfig>;
  } catch {
    return {};
  }
}

function write(data: Record<string, SiteConfig>): void {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

/** Get config by artistId — falls back to DEFAULT_CONFIGS */
export function getConfig(artistId: string): SiteConfig | null {
  const store = read();
  return store[artistId] ?? DEFAULT_CONFIGS[artistId] ?? null;
}

/** Get config by slug — falls back to CONFIG_BY_SLUG */
export function getConfigBySlug(slug: string): SiteConfig | null {
  const store = read();
  const saved = Object.values(store).find(c => c.slug === slug);
  return saved ?? CONFIG_BY_SLUG[slug] ?? null;
}

/** Save / update config by artistId */
export function setConfig(artistId: string, patch: Partial<SiteConfig>): void {
  const store = read();
  const existing = store[artistId] ?? DEFAULT_CONFIGS[artistId] ?? {} as SiteConfig;
  store[artistId] = { ...existing, ...patch } as SiteConfig;
  write(store);
}
