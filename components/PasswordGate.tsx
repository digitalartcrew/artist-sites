'use client';
import { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';

const KEY = 'ls_unlocked';
const PASSWORD = 'ricjilla123';

export default function PasswordGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState<boolean | null>(null);
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    setUnlocked(localStorage.getItem(KEY) === '1');
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (input === PASSWORD) {
      localStorage.setItem(KEY, '1');
      setUnlocked(true);
    } else {
      setError(true);
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      setInput('');
    }
  }

  // Still checking localStorage — render nothing to avoid flash
  if (unlocked === null) return null;

  if (unlocked) return <>{children}</>;

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm space-y-8 text-center">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2">
          <Zap className="h-6 w-6 text-red-500 fill-red-500" />
          <span className="text-xl font-black uppercase tracking-widest text-white">LinkStage</span>
        </div>

        {/* Card */}
        <div className={`bg-zinc-900 border border-zinc-800 rounded-2xl p-8 space-y-6 transition-transform ${shaking ? 'animate-[shake_0.4s_ease-in-out]' : ''}`}>
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-red-500">Private Preview</p>
            <h1 className="text-2xl font-black text-white">Enter Password</h1>
            <p className="text-sm text-zinc-500">This site is under construction.</p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <input
              type="password"
              autoFocus
              className={`w-full bg-zinc-800 border rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors placeholder:text-zinc-600 ${
                error ? 'border-red-500 focus:border-red-400' : 'border-zinc-700 focus:border-zinc-500'
              }`}
              placeholder="Password"
              value={input}
              onChange={(e) => { setInput(e.target.value); setError(false); }}
            />
            {error && (
              <p className="text-xs text-red-500 text-left">Incorrect password. Try again.</p>
            )}
            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider text-sm py-3 rounded-lg transition-colors"
            >
              Enter
            </button>
          </form>
        </div>

        <p className="text-xs text-zinc-700">© {new Date().getFullYear()} LinkStage</p>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%       { transform: translateX(-8px); }
          40%       { transform: translateX(8px); }
          60%       { transform: translateX(-6px); }
          80%       { transform: translateX(6px); }
        }
      `}</style>
    </div>
  );
}
