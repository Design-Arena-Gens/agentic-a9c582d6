import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Manrope, Playfair_Display } from 'next/font/google';
import './globals.css';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'Lumi Seo | Digital Muse & UGC Creator',
  description:
    'Lumi Seo is a Seoul-born, Paris-raised UGC muse blending Korean refinement with European flair. Discover media kits, signature aesthetics, and brand storylines.',
  openGraph: {
    title: 'Lumi Seo | Digital Muse & UGC Creator',
    description:
      'A Seoul-born, Paris-raised digital muse delivering editorial-ready visuals with authentic cultural fusion.',
    url: 'https://agentic-a9c582d6.vercel.app',
    siteName: 'Lumi Seo',
    images: [
      {
        url: 'https://agentic-a9c582d6.vercel.app/og.svg',
        width: 1200,
        height: 630,
        alt: 'Lumi Seo — Korean European UGC Muse',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumi Seo | Digital Muse & UGC Creator',
    description:
      'A Seoul-born, Paris-raised digital muse delivering editorial-ready visuals with authentic cultural fusion.',
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${playfair.variable}`}>
        {children}
      </body>
    </html>
  );
}
