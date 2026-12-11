import type { Metadata, Viewport } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/lib/config/site';
import { DEFAULT_LOCALE, getLocaleMeta } from '@/lib/i18n/config';
import { getOrganizationJsonLd, getWebSiteJsonLd } from '@/lib/seo';
import AnalyticsScripts from '@/components/analytics/AnalyticsScripts';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f172a',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.url),
  title: {
    default: 'VeBuild — Digital Solutions, E-Commerce & Business Automation in Oman',
    template: '%s | VeBuild',
  },
  description:
    'We Make Businesses Work Smarter. VeBuild helps SMEs in Oman and beyond attract customers, sell online, automate workflows, and manage technology reliably.',
  keywords: [
    'Website Development Oman',
    'Web Design Muscat',
    'E-commerce Development Oman',
    'Business Automation Oman',
    'Website Maintenance Oman',
    'Custom Software Development Oman',
    'Digital Solutions for SMEs Oman',
  ],
  authors: [{ name: 'VeBuild' }],
  creator: 'VeBuild',
  publisher: 'VeBuild',
  manifest: '/site.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'VeBuild — We Make Businesses Work Smarter.',
    description:
      'Digital commerce, business automation, digital marketing, and technology solutions for SMEs in Oman and beyond.',
    url: siteConfig.brand.url,
    siteName: siteConfig.brand.name,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VeBuild — We Make Businesses Work Smarter.',
    description:
      'Digital commerce, business automation, digital marketing, and technology solutions for SMEs in Oman and beyond.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localeMeta = getLocaleMeta(DEFAULT_LOCALE);
  const orgJsonLd = getOrganizationJsonLd();
  const siteJsonLd = getWebSiteJsonLd();

  return (
    <html
      lang={localeMeta.code}
      dir={localeMeta.dir}
      className={`${inter.variable} ${manrope.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white font-sans text-slate-900 antialiased">
        {children}
        <FloatingWhatsApp />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
