/**
 * File-based store for App CMS data.
 * Writes to data/cms-[artistId].json
 */
import fs from 'fs';
import path from 'path';
import type { CmsData } from './cms-types';
import { DEFAULT_CMS } from './cms-defaults';

function filePath(artistId: string): string {
  return path.join(process.cwd(), 'data', `cms-${artistId}.json`);
}

function readCms(artistId: string): CmsData | null {
  try {
    const fp = filePath(artistId);
    if (!fs.existsSync(fp)) return null;
    return JSON.parse(fs.readFileSync(fp, 'utf-8')) as CmsData;
  } catch {
    return null;
  }
}

function writeCms(data: CmsData): void {
  const dir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filePath(data.artistId), JSON.stringify(data, null, 2));
}

/** Get CMS data by artistId — falls back to defaults */
export function getCmsData(artistId: string): CmsData | null {
  return readCms(artistId) ?? DEFAULT_CMS[artistId] ?? null;
}

/** Get CMS data by slug (for public API) */
export function getCmsDataBySlug(slug: string): CmsData | null {
  // Check saved files first
  const dir = path.join(process.cwd(), 'data');
  if (fs.existsSync(dir)) {
    for (const file of fs.readdirSync(dir)) {
      if (!file.startsWith('cms-')) continue;
      try {
        const data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf-8')) as CmsData;
        if (data.slug === slug) return data;
      } catch { /* skip */ }
    }
  }
  // Fall back to defaults
  const entry = Object.values(DEFAULT_CMS).find(d => d.slug === slug);
  return entry ?? null;
}

/** Save CMS data */
export function saveCmsData(data: CmsData): void {
  writeCms({ ...data, updatedAt: new Date().toISOString() });
}
