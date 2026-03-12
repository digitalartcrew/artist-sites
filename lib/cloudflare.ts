/**
 * Cloudflare Pages deploy integration.
 * Each artist site is a Cloudflare Pages project.
 * Docs: https://developers.cloudflare.com/api/operations/pages-project-create-project
 */

const CF_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID ?? '';
const CF_API_TOKEN  = process.env.CLOUDFLARE_API_TOKEN ?? '';
const BASE          = `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}`;

async function cfFetch(path: string, opts: RequestInit = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...opts,
    headers: {
      Authorization: `Bearer ${CF_API_TOKEN}`,
      'Content-Type': 'application/json',
      ...(opts.headers ?? {}),
    },
  });
  const json = await res.json() as { success: boolean; errors: { message: string }[]; result: unknown };
  if (!json.success) throw new Error(json.errors?.[0]?.message ?? 'Cloudflare API error');
  return json.result;
}

/** Create a new Pages project for an artist (call once on first deploy). */
export async function createPagesProject(slug: string) {
  return cfFetch('/pages/projects', {
    method: 'POST',
    body: JSON.stringify({ name: slug, production_branch: 'main' }),
  });
}

/** Upload (or update) the generated index.html for an artist's site. */
export async function deployHtml(slug: string, html: string): Promise<string> {
  // Cloudflare Pages Direct Upload API uses FormData
  const form = new FormData();
  form.append('manifest', JSON.stringify({ '/index.html': 'index.html' }));
  form.append('index.html', new Blob([html], { type: 'text/html' }), 'index.html');

  // Create a deployment
  const uploadRes = await fetch(
    `${BASE}/pages/projects/${slug}/deployments`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${CF_API_TOKEN}` },
      body: form,
    },
  );
  const uploadJson = await uploadRes.json() as { success: boolean; result: { url: string }; errors: { message: string }[] };
  if (!uploadJson.success) throw new Error(uploadJson.errors?.[0]?.message ?? 'Deploy failed');
  return uploadJson.result?.url ?? `https://${slug}.pages.dev`;
}

/** Add a custom domain to a Pages project. */
export async function addCustomDomain(slug: string, domain: string) {
  return cfFetch(`/pages/projects/${slug}/domains`, {
    method: 'POST',
    body: JSON.stringify({ name: domain }),
  });
}
