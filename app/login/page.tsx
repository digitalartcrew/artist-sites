'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const ACCOUNTS: Record<string, { id: string; name: string; slug: string; color: string; password: string }> = {
  'ricjilla@linkstage.app': {
    id: 'ric-jilla-test', name: 'Ric Jilla',
    slug: 'ric-jilla', color: '#9E1B32', password: 'jilla123',
  },
};

const TEST_CREDS = [
  { name: 'Ric Jilla', email: 'ricjilla@linkstage.app', password: 'jilla123', color: '#9E1B32' },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const account = ACCOUNTS[email.toLowerCase().trim()];
    if (!account || account.password !== password) {
      setError('Invalid email or password.');
      return;
    }
    localStorage.setItem('artist_session', JSON.stringify({
      id: account.id, name: account.name, slug: account.slug, color: account.color,
    }));
    router.push('/dashboard');
  };

  const fillCreds = (email: string, password: string) => {
    setEmail(email);
    setPassword(password);
    setError('');
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md space-y-8">

        {/* Header */}
        <div className="text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-red-500 mb-2">Link Stage</p>
          <h1 className="text-3xl font-black uppercase tracking-tight">Sign In</h1>
          <p className="text-zinc-500 text-sm mt-2">Access your artist dashboard</p>
        </div>

        {/* Login form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-zinc-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-zinc-500 transition-colors"
            />
          </div>
          {error && (
            <p className="text-red-500 text-xs font-semibold">{error}</p>
          )}
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-lg text-sm uppercase tracking-wider transition-colors"
          >
            Sign In →
          </button>
        </form>

        {/* Test accounts */}
        <div className="border border-zinc-800 rounded-xl p-5 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">Test Accounts — click to fill</p>
          {TEST_CREDS.map(c => (
            <button
              key={c.email}
              onClick={() => fillCreds(c.email, c.password)}
              className="w-full text-left px-4 py-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 transition-colors border border-zinc-800 hover:border-zinc-700"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-block w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                <span className="font-bold text-sm">{c.name}</span>
              </div>
              <div className="text-xs text-zinc-500 pl-4 space-y-0.5">
                <div>{c.email}</div>
                <div>Password: <span className="font-mono text-zinc-400">{c.password}</span></div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
