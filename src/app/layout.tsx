import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Delvion.ai — AI-Powered Supply Chain & Procurement Intelligence',
  description: 'Transform your procurement with AI-driven RFQ management, intelligent vendor scoring, automated bidding analysis, and smart agreement insights. The future of supply chain management.',
  keywords: 'procurement, RFQ, supply chain, AI, vendor management, bidding analysis, SCM, SaaS',
  openGraph: {
    title: 'Delvion.ai — AI-Powered Supply Chain & Procurement Intelligence',
    description: 'Transform your procurement with AI-driven RFQ management, intelligent vendor scoring, and smart supply chain automation.',
    url: 'https://delvion.ai',
    siteName: 'Delvion.ai',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delvion.ai — AI-Powered Supply Chain Intelligence',
    description: 'Transform your procurement with AI-driven RFQ management and intelligent vendor scoring.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="bg-surface-dark text-midnight-200 font-body">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
