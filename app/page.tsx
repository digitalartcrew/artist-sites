import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <div className="max-w-2xl text-center space-y-6">
        <p className="text-xs font-bold tracking-widest uppercase text-red-500">Link Stage</p>
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-none">
          Your Music.<br/><span className="text-red-500">Your Stage.</span>
        </h1>
        <p className="text-zinc-400 text-lg leading-relaxed">
          AI-powered landing pages built for music artists. Answer a few questions and get
          a professional site used by Preacher Bishop, Gaitta, Valentino, and Rich &amp; Loyal.
          Free to start. No code needed.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-3 rounded-lg text-sm uppercase tracking-wider transition-colors"
          >
            Open Dashboard →
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-6 pt-8 text-center">
          {[
            { stat: 'Free', label: 'To start' },
            { stat: 'AI', label: 'Updates' },
            { stat: '1 Form', label: 'Full site' },
          ].map(({ stat, label }) => (
            <div key={label}>
              <p className="text-3xl font-black text-red-500">{stat}</p>
              <p className="text-xs text-zinc-500 uppercase tracking-widest mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
