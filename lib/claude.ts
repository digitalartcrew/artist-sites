import Anthropic from '@anthropic-ai/sdk';
import type { SiteConfig, UpdateDiff } from './types';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export interface UpdateResult {
  updatedConfig: SiteConfig;
  diffs: UpdateDiff[];
  summary: string;
}

const FIELD_LABELS: Record<string, string> = {
  name: 'Artist Name',
  tagline: 'Tagline',
  genre: 'Genre',
  location: 'Location',
  bio: 'Biography',
  appleMusicUrl: 'Apple Music URL',
  itunesArtistId: 'iTunes Artist ID',
  accentColor: 'Accent Color',
  secondaryColor: 'Secondary Color',
  contactEmail: 'Contact Email',
  contactPhone: 'Contact Phone',
  bookingEmail: 'Booking Email',
  pressEmail: 'Press Email',
  tickerItems: 'Ticker Text',
};

function diff(oldCfg: SiteConfig, newCfg: SiteConfig): UpdateDiff[] {
  const diffs: UpdateDiff[] = [];
  for (const key of Object.keys(FIELD_LABELS) as (keyof SiteConfig)[]) {
    const oldVal = String(Array.isArray(oldCfg[key]) ? (oldCfg[key] as string[]).join(', ') : oldCfg[key] ?? '');
    const newVal = String(Array.isArray(newCfg[key]) ? (newCfg[key] as string[]).join(', ') : newCfg[key] ?? '');
    if (oldVal !== newVal) {
      diffs.push({ field: key, label: FIELD_LABELS[key], oldValue: oldVal, newValue: newVal });
    }
  }
  // Check tourDates
  const oldDates = JSON.stringify(oldCfg.tourDates);
  const newDates = JSON.stringify(newCfg.tourDates);
  if (oldDates !== newDates) {
    diffs.push({
      field: 'tourDates',
      label: 'Tour Dates',
      oldValue: `${oldCfg.tourDates.length} date(s)`,
      newValue: `${newCfg.tourDates.length} date(s)`,
    });
  }
  // Check customSections
  const oldSec = JSON.stringify(oldCfg.customSections);
  const newSec = JSON.stringify(newCfg.customSections);
  if (oldSec !== newSec) {
    diffs.push({
      field: 'customSections',
      label: 'Custom Sections',
      oldValue: `${oldCfg.customSections.length} section(s)`,
      newValue: `${newCfg.customSections.length} section(s)`,
    });
  }
  return diffs;
}

export async function processUpdatePrompt(
  currentConfig: SiteConfig,
  userPrompt: string,
): Promise<UpdateResult> {
  const systemPrompt = `You are an assistant that helps musicians update their artist website configuration.
You will receive the current site configuration as JSON and a natural language update request.
Return ONLY a valid JSON object with the updated configuration — no markdown, no explanation, just the JSON.
Only change the fields explicitly requested. Preserve all other fields exactly.
The JSON must match the SiteConfig type structure.`;

  const userMessage = `Current site configuration:
${JSON.stringify(currentConfig, null, 2)}

Update request: "${userPrompt}"

Return the complete updated configuration as JSON.`;

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 4096,
    messages: [{ role: 'user', content: userMessage }],
    system: systemPrompt,
  });

  const content = response.content[0];
  if (content.type !== 'text') throw new Error('Unexpected response type from Claude');

  let updatedConfig: SiteConfig;
  try {
    // Strip any accidental markdown fences
    const jsonText = content.text.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();
    updatedConfig = JSON.parse(jsonText) as SiteConfig;
  } catch {
    throw new Error('Claude returned invalid JSON — please try again');
  }

  const diffs = diff(currentConfig, updatedConfig);
  const summary = diffs.length
    ? `Updated ${diffs.length} field${diffs.length > 1 ? 's' : ''}: ${diffs.map(d => d.label).join(', ')}`
    : 'No changes detected';

  return { updatedConfig, diffs, summary };
}
