import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Artist Sites — Website Builder for Musicians',
  description: 'Create a beautiful artist website in minutes. Free to start.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-black text-white">{children}</body>
    </html>
  );
}
