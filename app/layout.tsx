import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Link Stage — AI Landing Page Designer for Music Artists',
  description: 'Create a stunning artist landing page in minutes with AI. Free to start.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-black text-white">{children}</body>
    </html>
  );
}
