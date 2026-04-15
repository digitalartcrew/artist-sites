import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';
import PasswordGate from '@/components/PasswordGate';

export default function HomePage() {
  return (
    <PasswordGate>
    <main className="min-h-screen bg-black text-white overflow-x-hidden">

      {/* ── Nav ── */}
      <header className="border-b border-white/10 sticky top-0 z-50 backdrop-blur-sm bg-black/80">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-red-500 fill-red-500" />
            <span className="text-lg font-black uppercase tracking-widest">LinkStage</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-zinc-400">
            <a href="#how" className="hover:text-white transition-colors">How It Works</a>
            <a href="#creators" className="hover:text-white transition-colors">Creators</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </nav>
          <Link
            href="/login"
            className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors"
          >
            Get Started →
          </Link>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative py-28 px-6 text-center overflow-hidden border-b border-white/10">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-red-600/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative max-w-4xl mx-auto space-y-7">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-red-500 border border-red-500/30 bg-red-500/10 px-3 py-1 rounded-full">
            For Artists · Creators · Brands
          </span>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-none">
            Turn Your Audience<br />
            <span className="text-red-500">Into Income.</span>
          </h1>

          <p className="text-zinc-400 text-xl leading-relaxed max-w-2xl mx-auto">
            One beautiful page. Drop exclusive content, sell direct to fans, build your community —
            and own every dollar, every email, every relationship.
          </p>

          <div className="flex gap-4 justify-center flex-wrap pt-2">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-lg text-sm uppercase tracking-wider transition-colors"
            >
              Build Your Page <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#how"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-zinc-300 hover:text-white font-bold px-8 py-4 rounded-lg text-sm uppercase tracking-wider transition-colors"
            >
              See How It Works
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 max-w-2xl mx-auto">
            {[
              { stat: '0%',      label: 'Platform fees' },
              { stat: 'Instant', label: 'Page goes live' },
              { stat: 'You Own', label: 'Your fan data' },
              { stat: '$0',      label: 'To start' },
            ].map(({ stat, label }) => (
              <div key={label}>
                <p className="text-2xl font-black text-red-500">{stat}</p>
                <p className="text-xs text-zinc-500 uppercase tracking-widest mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVEN vs LinkStage ── */}
      <section className="py-20 px-6 border-b border-white/10 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <p className="text-xs font-bold tracking-widest uppercase text-red-500">Why LinkStage</p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
              Not Just Links.<br />An Entire Revenue Stage.
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Other platforms show your links. LinkStage turns every click into a revenue opportunity
              — with your brand front and center.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {pillars.map(({ icon, title, body }) => (
              <div key={title} className="bg-zinc-900 border border-white/10 rounded-2xl p-7 space-y-3 hover:border-red-500/30 transition-colors">
                <span className="text-3xl">{icon}</span>
                <h3 className="font-black uppercase tracking-tight text-lg">{title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Drop Engine ── */}
      <section className="py-20 px-6 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-xs font-bold tracking-widest uppercase text-red-500">Coming Soon</p>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
                The Drop Engine
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Release exclusive music, content, and experiences directly to your fans — before Spotify,
                before streaming, before anyone else.
              </p>
              <ul className="space-y-3">
                {drops.map(d => (
                  <li key={d} className="flex items-start gap-3 text-sm text-zinc-300">
                    <span className="text-red-500 mt-0.5 shrink-0">✦</span>
                    {d}
                  </li>
                ))}
              </ul>
              <div className="inline-block bg-red-500/10 border border-red-500/20 rounded-xl px-5 py-3">
                <p className="text-xs text-red-400 font-bold uppercase tracking-wider">Join the Waitlist</p>
                <p className="text-zinc-400 text-xs mt-1">Drop Engine launches Q3 2025 for LinkStage members</p>
              </div>
            </div>

            {/* Drop card mockup */}
            <div className="relative">
              <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 space-y-4 shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-1 rounded-full">
                    🔥 Exclusive Drop
                  </span>
                  <span className="text-xs text-zinc-500">47 of 100 remaining</span>
                </div>
                <div className="h-32 bg-zinc-800 rounded-xl flex items-center justify-center text-4xl">
                  🎵
                </div>
                <div>
                  <p className="font-black text-lg">Good 4 Mi — Early Access</p>
                  <p className="text-zinc-500 text-sm">Jhonni Blaze · Before Spotify Release</p>
                </div>
                {/* Countdown */}
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[['02', 'Days'], ['14', 'Hrs'], ['33', 'Min'], ['09', 'Sec']].map(([val, label]) => (
                    <div key={label} className="bg-zinc-800 rounded-lg py-2">
                      <p className="text-xl font-black text-red-500">{val}</p>
                      <p className="text-[10px] text-zinc-500 uppercase">{label}</p>
                    </div>
                  ))}
                </div>
                <button className="w-full bg-red-600 text-white font-bold py-3 rounded-xl text-sm uppercase tracking-wider">
                  Get Early Access — $3.99
                </button>
              </div>
              {/* Glow */}
              <div className="absolute inset-0 bg-red-600/5 rounded-2xl blur-xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Who It's For ── */}
      <section className="py-20 px-6 border-b border-white/10 bg-zinc-950" id="creators">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <p className="text-xs font-bold tracking-widest uppercase text-red-500">Who It's For</p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
              Any Creator.<br />Any Audience.
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              EVEN locks you into music. LinkStage works for every creator economy category.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {creatorTypes.map(({ emoji, type, example }) => (
              <div key={type} className="bg-zinc-900 border border-white/10 rounded-2xl p-6 text-center space-y-3 hover:border-red-500/30 transition-colors group">
                <span className="text-4xl block">{emoji}</span>
                <h3 className="font-black uppercase tracking-tight">{type}</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">{example}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-20 px-6 border-b border-white/10" id="how">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <p className="text-xs font-bold tracking-widest uppercase text-red-500">The Funnel</p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
              From Link to Income<br />in Minutes
            </h2>
          </div>
          <div className="relative">
            {/* Connector line */}
            <div className="hidden sm:block absolute left-1/2 top-10 bottom-10 w-px bg-gradient-to-b from-red-600 via-red-600/30 to-transparent -translate-x-1/2" />
            <div className="space-y-6">
              {funnel.map(({ step, title, body, note }, i) => (
                <div key={step} className={`flex gap-6 items-start ${i % 2 === 1 ? 'sm:flex-row-reverse' : ''}`}>
                  <div className="h-14 w-14 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-black shrink-0 relative z-10">
                    {step}
                  </div>
                  <div className={`bg-zinc-900 border border-white/10 rounded-2xl p-6 flex-1 hover:border-red-500/20 transition-colors ${i % 2 === 1 ? 'sm:text-right' : ''}`}>
                    <h3 className="font-black uppercase tracking-tight text-lg mb-2">{title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">{body}</p>
                    {note && <p className="text-xs text-red-400 mt-2 font-semibold">{note}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="py-20 px-6 border-b border-white/10 bg-zinc-950" id="pricing">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <p className="text-xs font-bold tracking-widest uppercase text-red-500">Pricing</p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
              Simple. Transparent. Yours.
            </h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">
              No percentage cuts. No surprise fees. One build, yours forever.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {plans.map(({ name, price, tag, desc, features, cta, highlight }) => (
              <div
                key={name}
                className={`rounded-2xl border p-8 flex flex-col gap-6 ${
                  highlight
                    ? 'border-red-500 ring-2 ring-red-500/20 bg-zinc-900'
                    : 'border-white/10 bg-zinc-900'
                }`}
              >
                {highlight && (
                  <span className="text-xs font-bold uppercase tracking-wider text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-1 rounded-full w-fit">
                    Most Popular
                  </span>
                )}
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">{tag}</p>
                  <h3 className="font-black uppercase tracking-tight text-2xl">{name}</h3>
                  <p className="text-zinc-500 text-sm mt-1">{desc}</p>
                </div>
                <div>
                  <span className="text-4xl font-black">${price.toLocaleString()}</span>
                  <span className="text-zinc-500 ml-2 text-sm">one-time</span>
                </div>
                <ul className="space-y-2 flex-1">
                  {features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-zinc-300">
                      <span className="text-red-500 shrink-0 mt-0.5">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/login"
                  className={`block text-center font-bold uppercase tracking-wider text-sm py-3 rounded-xl transition-colors ${
                    highlight
                      ? 'bg-red-600 hover:bg-red-500 text-white'
                      : 'border border-white/20 hover:border-white/40 text-zinc-300 hover:text-white'
                  }`}
                >
                  {cta}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-zinc-900 border border-white/10 rounded-2xl p-8 grid sm:grid-cols-2 gap-6">
            {addons.map(({ title, price, desc }) => (
              <div key={title} className="flex gap-4">
                <span className="text-red-500 mt-0.5 shrink-0">✦</span>
                <div>
                  <div className="flex gap-2 items-center flex-wrap">
                    <p className="font-bold">{title}</p>
                    <span className="text-xs text-red-400 font-bold">{price}</span>
                  </div>
                  <p className="text-zinc-500 text-sm mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vision ── */}
      <section className="py-20 px-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <p className="text-xs font-bold tracking-widest uppercase text-red-500">The Bigger Picture</p>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
            Built With Real Artists First.<br />
            <span className="text-red-500">Then the World.</span>
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl mx-auto">
            We build LinkStage with a small circle of artists before we scale. Every feature ships
            because a real creator needed it — not because a product manager guessed.
          </p>
          <div className="grid sm:grid-cols-3 gap-6 pt-4 text-left">
            {vision.map(({ title, body }) => (
              <div key={title} className="bg-zinc-900 border border-white/10 rounded-xl p-6 space-y-2 hover:border-red-500/30 transition-colors">
                <h4 className="font-black uppercase tracking-tight text-red-500">{title}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 px-6 bg-red-600 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none">
            Make Money From<br />Your Audience Today.
          </h2>
          <p className="text-red-100 text-lg">
            Your page is live in minutes. No code. No designers. Just your brand.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 bg-black hover:bg-zinc-900 text-white font-bold px-10 py-4 rounded-lg text-sm uppercase tracking-wider transition-colors"
          >
            Start Building Free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-red-500 fill-red-500" />
            <span className="font-black uppercase tracking-widest text-white">LinkStage</span>
            <span className="text-zinc-600">·</span>
            <span className="text-xs">Turn your audience into income</span>
          </div>
          <p>© {new Date().getFullYear()} LinkStage. All rights reserved.</p>
        </div>
      </footer>
    </main>
    </PasswordGate>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────

const pillars = [
  {
    icon: '💰',
    title: 'Monetization First',
    body: 'Every link on your page is a revenue opportunity. Sell music, experiences, merch, and exclusive content directly — no middleman, no percentage cut.',
  },
  {
    icon: '🎯',
    title: 'Emotion Over Utility',
    body: '"Support your favorite artist" converts 10× better than "here are my links." LinkStage pages are built to make fans feel like insiders.',
  },
  {
    icon: '📊',
    title: 'You Own the Data',
    body: 'Every fan click, email, and purchase is yours. No platform can take your audience away. Build a relationship that survives algorithm changes.',
  },
];

const drops = [
  'Release music before Spotify — fans pay for early access',
  'Limited-quantity drops with real scarcity counters',
  'Countdown timers that drive urgency and conversion',
  'VIP tier access for your most loyal supporters',
  'Daily payouts — no 30-day waits',
];

const creatorTypes = [
  {
    emoji: '🎤',
    type: 'Artists',
    example: 'Music drops, merch, tickets, fan memberships — all in one link',
  },
  {
    emoji: '🍗',
    type: 'Food Brands',
    example: 'Order online, promote specials, build a loyalty community around your brand',
  },
  {
    emoji: '📱',
    type: 'Influencers',
    example: 'Monetize your following with paid content, brand collabs, and exclusive access',
  },
  {
    emoji: '🏆',
    type: 'Athletes',
    example: 'Sell autographs, training content, meet-and-greets, and branded merch',
  },
];

const funnel = [
  {
    step: '1',
    title: 'Build Your Page',
    body: 'AI generates your branded link page in minutes — custom colors, fonts, logo, and links that match your identity.',
    note: null,
  },
  {
    step: '2',
    title: 'Share One Link',
    body: 'Drop your LinkStage URL in every bio, every post, every DM. One destination for your entire audience.',
    note: 'Works on Instagram, TikTok, Twitter, YouTube — everywhere.',
  },
  {
    step: '3',
    title: 'Convert Fans to Buyers',
    body: 'Fans land on your page and see your music, drops, merch, and experiences. Every visit is a sales opportunity.',
    note: null,
  },
  {
    step: '4',
    title: 'Get Paid Directly',
    body: 'Revenue goes straight to your account. No platform taking a cut. No waiting 30 days. Your money, your terms.',
    note: '0% platform fees on direct sales.',
  },
];

const plans = [
  {
    name: 'Link Page',
    tag: 'Get Started',
    price: 0,
    desc: 'Your branded link-in-bio page, live in minutes',
    highlight: false,
    cta: 'Start Free',
    features: [
      'AI-generated branded page',
      'Unlimited links',
      'Custom colors & fonts',
      'Logo upload or AI creation',
      'linkstage.app/yourname',
    ],
  },
  {
    name: 'Creator Pro',
    tag: 'Most Popular',
    price: 29,
    desc: 'Full monetization stack — drops, analytics, fan data',
    highlight: true,
    cta: 'Get Creator Pro',
    features: [
      'Everything in Link Page',
      'Drop Engine (exclusive releases)',
      'Fan email capture',
      'Revenue analytics dashboard',
      'Custom domain',
      'Priority support',
    ],
  },
  {
    name: 'Full Platform',
    tag: 'For Labels & Brands',
    price: 750,
    desc: 'Custom-built website + mobile apps, yours forever',
    highlight: false,
    cta: 'Talk to Us',
    features: [
      'Custom website (one-time build)',
      'iOS + Android apps available',
      'White-label branding',
      'Full commerce integration',
      'Dedicated account manager',
    ],
  },
];

const addons = [
  { title: 'Custom Domain', price: 'From $15/yr', desc: 'Your name, your URL. We handle DNS.' },
  { title: 'Hosting', price: 'From $20/mo', desc: 'Fast, managed hosting. No server knowledge needed.' },
  { title: 'Content Updates', price: '1st month free', desc: 'New drops, dates, or layout changes — we handle it.' },
  { title: 'Analytics Reports', price: 'Included', desc: 'See what earns, what clicks, and who your top fans are.' },
];

const vision = [
  {
    title: 'Artist First',
    body: 'We build with real artists before we scale. Every feature is tested in the real world with real fans.',
  },
  {
    title: 'You Own It',
    body: 'Your domain, your brand, your fan data. We build it — you own it. No lock-in, no hostage data.',
  },
  {
    title: 'Global Platform',
    body: 'Starting with independent artists, scaling to every creator category worldwide. The future is direct-to-fan.',
  },
];
