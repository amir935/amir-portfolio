import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { profile } from '@/lib/content';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: 'Amir Mohammed — AI & Integration Engineer',
  description:
    'Portfolio of Amir Mohammed, AI developer and full-stack & integration engineer: React, Node.js, MuleSoft and Microsoft Power Platform.',
  openGraph: {
    title: 'Amir Mohammed — AI & Integration Engineer',
    description: 'React, Node.js, MuleSoft, Power Platform and applied AI.',
    type: 'website',
    url: '/',
    siteName: 'Amir Mohammed',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amir Mohammed — AI & Integration Engineer',
    description: 'React, Node.js, MuleSoft, Power Platform and applied AI.',
  },
};

export const viewport = {
  themeColor: '#070b14',
};

// Applies the saved light/dark choice before first paint, so there's no flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      {/* Browser extensions (Grammarly, password managers, etc.) add attributes to <body>
          before React hydrates; this stops those from raising a hydration warning. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
