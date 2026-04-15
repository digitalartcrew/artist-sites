# LinkStage — Artist Commerce Platform

A full-stack SaaS platform for independent music artists. Pays for itself on day one with zero platform fees, direct-to-fan commerce, AI-powered site generation, and a managed mobile app development pipeline.

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) | 16.1.6 | Full-stack React framework (App Router) |
| [React](https://react.dev) | 19.2.3 | UI library |
| [TypeScript](https://typescriptlang.org) | ^5 | Type safety throughout |
| [Tailwind CSS](https://tailwindcss.com) | v4 | Utility-first styling |
| [Shadcn/ui](https://ui.shadcn.com) | ^4 | Component library (base-nova style) |
| [Lucide React](https://lucide.dev) | ^0.577 | Icon set |
| [Sonner](https://sonner.emilkowal.ski) | ^2 | Toast notifications |
| [next-themes](https://github.com/pacocoursey/next-themes) | ^0.4 | Dark mode |

### Backend / Services
| Technology | Purpose |
|---|---|
| [Supabase](https://supabase.com) | PostgreSQL database, Auth (RLS), file storage |
| [Anthropic Claude API](https://anthropic.com) | AI site generation, design specs, AI consultant (claude-sonnet-4-6) |
| [Stripe](https://stripe.com) | Subscription billing, webhooks |
| [Name.com API](https://www.name.com/api-docs) | Domain search and registration |
| [Cloudflare Pages](https://pages.cloudflare.com) | Custom domain DNS and CDN |

### Mobile App (companion — `ric-jilla-ios`)
| Technology | Version | Purpose |
|---|---|---|
| [Expo](https://expo.dev) | SDK 55 | React Native framework |
| [React Native](https://reactnative.dev) | 0.83.4 | Mobile UI |
| [expo-audio](https://docs.expo.dev/versions/latest/sdk/audio) | ^55 | Audio playback |
| [react-native-webview](https://github.com/react-native-webview/react-native-webview) | 13.16 | YouTube embeds |
| [react-native-youtube-iframe](https://github.com/LonelyCpp/react-native-youtube-iframe) | ^2.4 | YouTube player |
| [Zustand](https://zustand-demo.pmnd.rs) | ^5 | Global state |
| [expo-linear-gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient) | ~55 | Gradient UI |
| [Lucide React Native](https://lucide.dev) | ^0.475 | Icons |

---

## Project Structure

```
artist-site-builder/
├── app/
│   ├── page.tsx                    # Marketing landing page
│   ├── login/page.tsx              # Auth (demo + production)
│   ├── dashboard/page.tsx          # Artist control panel (9 tabs)
│   ├── [slug]/route.ts             # Live artist site HTML (/{slug})
│   └── api/
│       ├── sites/route.ts          # GET/PUT site config
│       ├── cms/route.ts            # GET/PUT CMS content (tracks, gigs, merch…)
│       ├── generate/route.ts       # POST → Claude generates site HTML
│       ├── update/route.ts         # POST → Claude processes natural language updates
│       ├── logo/route.ts           # POST → Claude generates SVG logo
│       ├── domains/route.ts        # GET search / POST purchase via Name.com
│       ├── preview/route.ts        # GET pre-built HTML previews
│       ├── project/route.ts        # GET/PUT development pipeline stages
│       ├── builds/route.ts         # GET/PUT iOS + Android build info
│       ├── design/route.ts         # GET/PUT/POST design generation (Claude)
│       ├── consult/route.ts        # GET/PUT/POST virtual consultation (Claude)
│       ├── app/[slug]/route.ts     # Public JSON endpoint for React Native app
│       └── webhooks/stripe/route.ts # Stripe subscription events
├── components/
│   ├── editor/SiteEditor.tsx       # Full site config editor
│   ├── update-prompt/UpdatePrompt.tsx # Natural language AI updates
│   ├── cms/CmsEditor.tsx           # CMS editor (tracks, gigs, blog, merch…)
│   ├── project/ProjectPipeline.tsx # Development pipeline stepper
│   ├── app-builds/AppBuildsTab.tsx # iOS/Android build management
│   ├── design/DesignStudio.tsx     # AI design generation studio
│   ├── consult/ConsultationTab.tsx # Virtual consultant + booking
│   └── ui/                         # Shadcn/ui base components
├── lib/
│   ├── types.ts                    # SiteConfig, UpdateDiff types
│   ├── cms-types.ts                # CmsData, CmsTrack, CmsGig… types
│   ├── project-types.ts            # ProjectData, AppBuilds, DesignSession, ConsultData
│   ├── defaults.ts                 # Default site configs (6 test artists)
│   ├── cms-defaults.ts             # Default CMS content
│   ├── store.ts                    # File-based site config store (data/)
│   ├── cms-store.ts                # File-based CMS store (data/)
│   ├── project-store.ts            # File-based project/build/design/consult stores
│   ├── claude.ts                   # Anthropic SDK client + processUpdatePrompt
│   ├── stripe.ts                   # Stripe client, checkout/portal session helpers
│   ├── supabase.ts                 # Supabase server client (SSR)
│   ├── namecom.ts                  # Name.com domain API client
│   ├── cloudflare.ts               # Cloudflare Pages DNS helper
│   ├── template.ts                 # HTML site template generator
│   └── utils.ts                    # cn() and shared utilities
├── data/                           # Runtime file store (gitignored)
│   ├── configs.json                # Site configs
│   ├── cms-{artistId}.json         # CMS data per artist
│   ├── project-{artistId}.json     # Pipeline stages per artist
│   ├── builds-{artistId}.json      # App build info per artist
│   ├── design-{artistId}.json      # Design session per artist
│   └── consult-{artistId}.json     # Consultation sessions per artist
├── supabase/
│   └── migrations/
│       ├── 001_init.sql            # Tables: artists, site_configs, deployments, subscriptions, config_history
│       └── 002_seed.sql            # Initial seed data
├── public/                         # Static assets
├── .env.local                      # Environment variables (see below)
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Environment Variables

Create `.env.local` in the project root:

```bash
# ── Anthropic (Claude AI) ─────────────────────────────────────────────────────
ANTHROPIC_API_KEY=sk-ant-...

# ── Supabase ──────────────────────────────────────────────────────────────────
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# ── Stripe ────────────────────────────────────────────────────────────────────
STRIPE_SECRET_KEY=sk_live_...          # or sk_test_... for development
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...

# ── Name.com (domain registration) ───────────────────────────────────────────
NAMECOM_USERNAME=your-username
NAMECOM_TOKEN=your-api-token

# ── Cloudflare (custom domain DNS) ───────────────────────────────────────────
CLOUDFLARE_API_TOKEN=your-token
CLOUDFLARE_ACCOUNT_ID=your-account-id

# ── App URL ───────────────────────────────────────────────────────────────────
NEXT_PUBLIC_APP_URL=https://linkstage.app   # or http://localhost:3000 locally
```

---

## Local Development Setup

### Prerequisites
- Node.js 20+ (LTS)
- npm 10+
- A Supabase project (free tier works)
- Anthropic API key

### Steps

```bash
# 1. Clone the repo
git clone <repo-url>
cd artist-site-builder

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Fill in the values above — at minimum ANTHROPIC_API_KEY + Supabase keys

# 4. Set up the database
# In Supabase dashboard → SQL Editor → run:
# supabase/migrations/001_init.sql
# supabase/migrations/002_seed.sql

# 5. Create the data directory (runtime file store)
mkdir -p data

# 6. Run the development server
npm run dev
# → http://localhost:3000
```

### Test Accounts (dev only)
The login page has hardcoded demo accounts for local testing:

| Email | Password | Artist |
|---|---|---|
| `ricjilla@linkstage.app` | `jilla123` | Ric Jilla |
| `jhonni@linkstage.app` | `jhonni123` | Jhonni Blaze |

---

## Database Setup (Supabase)

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run `supabase/migrations/001_init.sql`
3. Run `supabase/migrations/002_seed.sql` for initial data
4. Copy your **Project URL** and **anon/service_role keys** into `.env.local`
5. Enable **Email Auth** under Authentication → Providers

Row Level Security is enabled on all tables. Each artist can only read/write their own data.

---

## Stripe Setup

1. Create a [Stripe](https://stripe.com) account
2. Create a product: **"LinkStage Hosting"** with a $15/month recurring price
3. Copy `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` to `.env.local`
4. Set up webhook endpoint pointing to `https://your-domain.com/api/webhooks/stripe`
   - Events to listen for: `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`
5. Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET`

For local webhook testing:
```bash
npm install -g stripe
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

---

## Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard or:
vercel env add ANTHROPIC_API_KEY
vercel env add NEXT_PUBLIC_SUPABASE_URL
# ... etc
```

The `data/` directory is ephemeral on Vercel (serverless). For production, all data persistence should go through Supabase — the file store is for local dev only.

---

## Dashboard Tabs Reference

| Tab | Route | Description |
|---|---|---|
| Edit Site | `/dashboard#edit` | Full site config editor — bio, links, colors, fonts, tour dates |
| AI Update | `/dashboard#update` | Natural language updates powered by Claude |
| Domain | `/dashboard#domain` | Search and purchase custom domains via Name.com |
| Hosting | `/dashboard#billing` | Stripe subscription management |
| Content (CMS) | `/dashboard#cms` | Manage tracks, gigs, blog, vault, merch, profile |
| Design Studio | `/dashboard#design` | AI-generated design specs for web, iOS, Android |
| App Builds | `/dashboard#app` | Track iOS/Android builds, TestFlight links, App Store links |
| Project | `/dashboard#project` | Development pipeline — Payment → Design → Dev → Launch |
| Consultation | `/dashboard#consult` | Virtual consultant (Alex) — initial, review, and final calls |

---

## Mobile App Integration

The React Native companion app (`ric-jilla-ios`) consumes content from this CMS via:

```
GET /api/app/{slug}
```

Returns the full `CmsData` object for the artist including tracks, gigs, blog posts, vault items, and merch. The mobile app uses this as its data source — no hardcoded content.

---

## Development Pipeline Flow

When an artist purchases mobile app development:

```
Payment Confirmed
    ↓
Initial Consultation (call with LinkStage consultant)
    ↓
Design Generation (AI creates specs for Web + iOS + Android)
    ↓
User Reviews & Requests Modifications
    ↓
Developer Review (LinkStage team finalises design)
    ↓
Development (code generation + build compilation)
    ↓
Review Call (progress demo with consultant)
    ↓
Testing (TestFlight / Play Store internal track)
    ↓
Final Call (sign-off)
    ↓
Launch (App Store + Play Store + Web live)
```

Progress is tracked in the **Project** dashboard tab. Consultant calls are managed in the **Consultation** tab with AI pre-screening powered by Claude.

---

## Contributing

This project is proprietary to LinkStage. Internal engineers should:

1. Branch from `main` using `feature/your-feature-name`
2. Run `npm run build` before opening a PR to catch TypeScript errors
3. All new API routes go under `app/api/`
4. All new UI components go under `components/`
5. Shared types go in `lib/types.ts` or `lib/cms-types.ts` or `lib/project-types.ts`
6. Never commit `.env.local` or the `data/` directory
