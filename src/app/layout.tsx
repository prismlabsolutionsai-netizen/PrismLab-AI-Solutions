import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Prism Lab — Applied AI & Intelligent Automation Studio',
  description: 'Modern AI solutions, intelligent agents, and automation engineering studio portfolio.',
  keywords: [
    'AI Automation',
    'Intelligent Agents',
    'Workflow Orchestration',
    'Process Automation',
    'Prism Lab',
    'Enterprise AI',
  ],
  authors: [{ name: 'Prism Lab' }],
  openGraph: {
    title: 'Prism Lab — Applied AI & Intelligent Automation Studio',
    description: 'Modern AI solutions, intelligent agents, and automation engineering studio portfolio.',
    url: 'https://prismlab.ai',
    siteName: 'Prism Lab',
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><polygon points='50,10 90,85 10,85' fill='%237C3AED'/><polygon points='50,10 90,85 50,85' fill='%23C026D3' opacity='0.7'/></svg>",
  },
};

export const viewport: Viewport = {
  themeColor: '#7C3AED',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF9FE] text-[#0F172A] antialiased selection:bg-violet-500/20 selection:text-violet-900">
        {children}
      </body>
    </html>
  );
}
