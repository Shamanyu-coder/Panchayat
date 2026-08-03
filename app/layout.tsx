import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/components/language-provider';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { AiAssistant } from '@/components/ai-assistant';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Sundarpur e-Panchayat Portal | Digital India',
  description:
    'Official e-Governance portal of Sundarpur Gram Panchayat. Apply for certificates, track complaints, view schemes, projects, finance and Gram Sabha proceedings.',
  keywords: ['e-panchayat', 'gram panchayat', 'digital india', 'citizen services', 'government schemes', 'Sundarpur', 'Kapurthala', 'Punjab'],
  themeColor: '#1e3a5f',
  openGraph: {
    title: 'Sundarpur e-Panchayat Portal',
    description: 'Official e-Governance portal of Sundarpur Gram Panchayat.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} style={{ fontFamily: 'var(--font-inter), Inter, system-ui, sans-serif' }}>
        <ThemeProvider>
          <LanguageProvider>
            <div className="flex min-h-screen flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
            <AiAssistant />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
