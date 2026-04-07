import Link from "next/link";
import { Music, Package, ShoppingBag, Ticket, Globe, Smartphone, Monitor, CheckCircle, ArrowRight, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Nav */}
      <header className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-red-500 fill-red-500" />
            <span className="text-lg font-black uppercase tracking-widest">LinkStage</span>
          </div>
          <Link
            href="/login"
            className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors"
          >
            Get Started →
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="py-24 px-6 text-center border-b border-white/10">
        <div className="max-w-4xl mx-auto space-y-6">
          <p className="text-xs font-bold tracking-widest uppercase text-red-500">The Artist Commerce Platform</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-none">
            Your Music.<br />
            <span className="text-red-500">Your Stage.</span>
          </h1>
          <p className="text-zinc-400 text-xl leading-relaxed max-w-2xl mx-auto">
            One link. Every revenue stream. Streams, merch, tickets, and direct sales —
            all staged for your fans in one place.
          </p>
          <div className="flex gap-4 justify-center flex-wrap pt-2">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-lg text-sm uppercase tracking-wider transition-colors"
            >
              Claim Your Stage <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-zinc-300 hover:text-white font-bold px-8 py-4 rounded-lg text-sm uppercase tracking-wider transition-colors"
            >
              See Pricing
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 text-center max-w-2xl mx-auto">
            {[
              { stat: "1 Link", label: "All your revenue" },
              { stat: "4 Streams", label: "Ways to earn" },
              { stat: "$0", label: "Per-sale fees" },
              { stat: "Your Brand", label: "Your domain" },
            ].map(({ stat, label }) => (
              <div key={label}>
                <p className="text-2xl font-black text-red-500">{stat}</p>
                <p className="text-xs text-zinc-500 uppercase tracking-widest mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is LinkStage */}
      <section className="py-20 px-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-xs font-bold tracking-widest uppercase text-red-500">What is LinkStage?</p>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
            Stage Everything.<br />Share One Link.
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl mx-auto">
            LinkStage is your artist storefront — a fully branded landing page (and optionally a mobile app)
            that puts every way fans can support you in one place. Music purchases, merch,
            tour tickets, and exclusive content, all under your name.
          </p>
        </div>
      </section>

      {/* Revenue Streams */}
      <section className="py-20 px-6 border-b border-white/10" id="features">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <p className="text-xs font-bold tracking-widest uppercase text-red-500">Revenue Streams</p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">4 Ways to Earn</h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">Every module is a revenue channel. Stack them all.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {revenueStreams.map(({ icon: Icon, title, description, badge }) => (
              <div key={title} className="bg-zinc-900 border border-white/10 rounded-2xl p-8 space-y-4 hover:border-red-500/40 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="h-12 w-12 bg-red-600/20 rounded-xl flex items-center justify-center">
                    <Icon className="h-6 w-6 text-red-500" />
                  </div>
                  {badge && (
                    <span className="text-xs font-bold uppercase tracking-wider text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-1 rounded-full">
                      {badge}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight">{title}</h3>
                <p className="text-zinc-400 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 border-b border-white/10 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <p className="text-xs font-bold tracking-widest uppercase text-red-500">The Process</p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">How It Works</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {steps.map(({ step, title, description }) => (
              <div key={step} className="text-center space-y-3">
                <div className="h-14 w-14 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-black mx-auto">
                  {step}
                </div>
                <h3 className="font-black uppercase tracking-tight text-lg">{title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 border-b border-white/10" id="pricing">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <p className="text-xs font-bold tracking-widest uppercase text-red-500">Pricing</p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Build Your Platform</h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">One-time build fee. Then just hosting and domain.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            {buildPlans.map(({ icon: Icon, name, price, description, features, highlight }) => (
              <div
                key={name}
                className={`rounded-2xl border p-8 flex flex-col space-y-6 ${
                  highlight
                    ? "border-red-500 ring-2 ring-red-500/30 bg-zinc-900"
                    : "border-white/10 bg-zinc-900"
                }`}
              >
                {highlight && (
                  <span className="text-xs font-bold uppercase tracking-wider text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-1 rounded-full w-fit">
                    Best Value
                  </span>
                )}
                <div className="h-12 w-12 bg-red-600/20 rounded-xl flex items-center justify-center">
                  <Icon className="h-6 w-6 text-red-500" />
                </div>
                <div>
                  <h3 className="font-black uppercase tracking-tight text-xl">{name}</h3>
                  <p className="text-zinc-500 text-sm mt-1">{description}</p>
                </div>
                <div>
                  <span className="text-4xl font-black">${price.toLocaleString()}</span>
                  <span className="text-zinc-500 ml-1">one-time</span>
                </div>
                <ul className="space-y-2 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-zinc-300">
                      <CheckCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/login"
                  className={`block text-center font-bold uppercase tracking-wider text-sm py-3 rounded-lg transition-colors ${
                    highlight
                      ? "bg-red-600 hover:bg-red-500 text-white"
                      : "border border-white/20 hover:border-white/40 text-zinc-300 hover:text-white"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>

          {/* Add-ons */}
          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-8">
            <h3 className="font-black uppercase tracking-tight text-lg mb-6">Add-Ons & Ongoing</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {addons.map(({ title, description, price }) => (
                <div key={title} className="flex items-start gap-4">
                  <CheckCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-white">{title}</p>
                      <span className="text-xs text-red-400 font-bold">{price}</span>
                    </div>
                    <p className="text-zinc-500 text-sm mt-0.5">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global vision */}
      <section className="py-20 px-6 border-b border-white/10 bg-zinc-950">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <p className="text-xs font-bold tracking-widest uppercase text-red-500">The Bigger Picture</p>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
            Built for You First.<br />
            <span className="text-red-500">Then the World.</span>
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl mx-auto">
            We are perfecting LinkStage with our first artists. Once dialed in, we will offer
            this platform to artists globally under the LinkStage brand — giving every independent
            artist the tools major labels pay millions for.
          </p>
          <div className="grid sm:grid-cols-3 gap-6 pt-4 text-left">
            {vision.map(({ title, description }) => (
              <div key={title} className="bg-zinc-900 border border-white/10 rounded-xl p-6 space-y-2 hover:border-red-500/30 transition-colors">
                <h4 className="font-black uppercase tracking-tight text-red-500">{title}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-red-600">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none">
            Ready to Stage<br />Your Empire?
          </h2>
          <p className="text-red-100 text-lg">
            Join the artists already building their platform on LinkStage.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 bg-black hover:bg-zinc-900 text-white font-bold px-10 py-4 rounded-lg text-sm uppercase tracking-wider transition-colors"
          >
            Claim Your Stage <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-red-500 fill-red-500" />
            <span className="font-black uppercase tracking-widest text-white">LinkStage</span>
          </div>
          <p>© {new Date().getFullYear()} LinkStage. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

const revenueStreams = [
  {
    icon: Music,
    title: "Streams & Purchases",
    badge: "Referral Income",
    description:
      "Add your Apple Music and Spotify referral codes. When fans buy songs or sign up for an Apple Music membership through your page, you earn a commission — automatically.",
  },
  {
    icon: Package,
    title: "Merch & Inventory",
    badge: "Shipping Built In",
    description:
      "Sell physical merch directly from your stage. Full inventory management, order tracking, and shipping integration — no third-party storefront needed.",
  },
  {
    icon: ShoppingBag,
    title: "Direct to Consumer",
    badge: "0% Fees",
    description:
      "Sell beats, exclusive drops, digital downloads, and fan memberships directly to your audience. You set the price, you keep the profit.",
  },
  {
    icon: Ticket,
    title: "Tours & Tickets",
    badge: "Live Revenue",
    description:
      "List your tour dates, embed ticket links, and promote upcoming shows. Fans get everything in one place — your stage.",
  },
];

const steps = [
  {
    step: "1",
    title: "We Build It",
    description:
      "Tell us your brand. We build your website, iOS app, or Android app — fully custom, fully yours.",
  },
  {
    step: "2",
    title: "You Share One Link",
    description:
      "Your LinkStage URL (on your domain) is the only link you ever need to share. Put it everywhere.",
  },
  {
    step: "3",
    title: "You Earn",
    description:
      "Merch sales, referral commissions, ticket links, direct sales — all tracked in your dashboard.",
  },
];

const buildPlans = [
  {
    icon: Monitor,
    name: "Website",
    price: 750,
    description: "Full branded web platform",
    highlight: false,
    features: [
      "Custom branded landing page",
      "All 4 revenue stream modules",
      "Your own domain",
      "Merch & inventory management",
      "Dashboard & analytics",
    ],
  },
  {
    icon: Globe,
    name: "All Three",
    price: 2250,
    description: "Website + iOS + Android",
    highlight: true,
    features: [
      "Everything in Website",
      "Native iOS app",
      "Native Android app",
      "App Store & Play Store submission",
      "Save $1,500 vs buying separately",
      "Priority support",
    ],
  },
  {
    icon: Smartphone,
    name: "Mobile App",
    price: 1500,
    description: "iOS or Android (each)",
    highlight: false,
    features: [
      "Native iOS or Android app",
      "All 4 revenue stream modules",
      "Push notifications for fans",
      "App Store submission",
      "Dashboard & analytics",
    ],
  },
];

const addons = [
  {
    title: "Custom Domain",
    price: "Starting at $15/yr",
    description: "Your name, your URL. We handle registration and DNS setup.",
  },
  {
    title: "Hosting",
    price: "Starting at $20/mo",
    description: "Fast, reliable hosting managed for you. No server knowledge needed.",
  },
  {
    title: "Content Updates",
    price: "Included 1st month",
    description: "New tour dates, merch drops, or layout changes — we update it for you.",
  },
  {
    title: "Analytics & Reporting",
    price: "Included",
    description: "See which streams earn the most. Track clicks, sales, and referral earnings.",
  },
];

const vision = [
  {
    title: "Artist First",
    description:
      "We build with real artists before we scale. Every feature is tested in the real world.",
  },
  {
    title: "Global Platform",
    description:
      "LinkStage.com will let any artist in the world order their own branded platform.",
  },
  {
    title: "You Own It",
    description:
      "Your domain, your brand, your data. We build it — you own it.",
  },
];
