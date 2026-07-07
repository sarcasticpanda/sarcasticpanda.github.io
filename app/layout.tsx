import type { Metadata } from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';
import { ScrollProgress } from '@/components/ScrollProgress';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const SITE_URL = 'https://lunarpanda.me';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Saubhagya Kashyap — Data Scientist · ML / Agentic AI Engineer',
    template: '%s — Saubhagya Kashyap',
  },
  description:
    'Final-year Big Data student shipping production AI/ML — computer vision, machine learning, GenAI agents, and automation. Data Science, ML & GenAI engineer.',
  keywords: [
    'Saubhagya Kashyap',
    'Lunar Panda',
    'Data Scientist',
    'Machine Learning',
    'Agentic AI',
    'GenAI',
    'LangGraph',
    'RAG',
    'Automation',
    'Portfolio',
  ],
  authors: [{ name: 'Saubhagya Kashyap', url: SITE_URL }],
  creator: 'Saubhagya Kashyap',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: 'Saubhagya Kashyap — Data Scientist · ML / Agentic AI Engineer',
    description:
      'Final-year Big Data student shipping production AI/ML — computer vision, machine learning, GenAI agents, and automation.',
    siteName: 'lunarpanda.me',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saubhagya Kashyap — Data Scientist · ML / Agentic AI Engineer',
    description:
      'Final-year Big Data student shipping production AI/ML — CV, ML, GenAI agents, and automation.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body>
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
