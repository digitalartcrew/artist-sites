/**
 * Name.com domain registration API.
 * Docs: https://www.name.com/api-docs
 */

const NAMECOM_USERNAME = process.env.NAMECOM_USERNAME ?? '';
const NAMECOM_TOKEN    = process.env.NAMECOM_TOKEN ?? '';
const BASE             = 'https://api.name.com/v4';

const auth = Buffer.from(`${NAMECOM_USERNAME}:${NAMECOM_TOKEN}`).toString('base64');

async function nameFetch<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...opts,
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/json',
      ...(opts.headers ?? {}),
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Name.com API error ${res.status}: ${text}`);
  }
  return res.json() as Promise<T>;
}

interface SearchResult {
  domainName: string;
  purchasable: boolean;
  purchasePrice: number;
  purchaseType: string;
  renewalPrice: number;
}

/** Search domain availability and pricing. */
export async function searchDomains(keyword: string): Promise<SearchResult[]> {
  const data = await nameFetch<{ results: SearchResult[] }>(
    `/domains:search`,
    {
      method: 'POST',
      body: JSON.stringify({ keyword, tldFilter: ['.com', '.net', '.org', '.co', '.io', '.music'] }),
    },
  );
  return data.results ?? [];
}

interface DomainOrder {
  domainName: string;
  purchasePrice: number;
}

/** Purchase a domain. artistEmail used for WHOIS. */
export async function purchaseDomain(domain: string, purchasePrice: number): Promise<DomainOrder> {
  return nameFetch<DomainOrder>('/domains', {
    method: 'POST',
    body: JSON.stringify({
      domainName: domain,
      purchasePrice,
      privacyEnabled: true,
      autorenewEnabled: true,
    }),
  });
}

/** Set DNS records to point domain to Cloudflare Pages. */
export async function pointToCloudflare(domain: string, target: string) {
  // Delete existing A/CNAME records then add CNAME
  const existing = await nameFetch<{ records: { id: number; type: string }[] }>(
    `/domains/${domain}/records`,
  );
  for (const rec of existing.records ?? []) {
    if (rec.type === 'A' || rec.type === 'CNAME') {
      await nameFetch(`/domains/${domain}/records/${rec.id}`, { method: 'DELETE' }).catch(() => {});
    }
  }
  // Add CNAME → Cloudflare Pages subdomain
  return nameFetch(`/domains/${domain}/records`, {
    method: 'POST',
    body: JSON.stringify({ type: 'CNAME', host: '@', answer: target, ttl: 300 }),
  });
}
