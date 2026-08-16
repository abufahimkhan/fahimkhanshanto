import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'Abu Fahim Khan | Web, Mobile & AI Application Developer',
  description: 'Full-stack software engineer building scalable web, mobile, backend, and AI-enabled applications.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} scroll-smooth`}>
      <body className="bg-[#080808] text-white antialiased selection:bg-[#00FF94] selection:text-black" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
