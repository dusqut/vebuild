import type { Metadata, Viewport } from 'next';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'VeBuild Speed Test - Test Your Internet Connection Speed',
  description: 'Free internet speed test by VeBuild. Test your download speed, upload speed, ping, and jitter with our accurate and reliable speed test tool.',
  keywords: 'speed test, internet speed, download speed, upload speed, ping test, bandwidth test, connection test',
  openGraph: {
    title: 'VeBuild Speed Test',
    description: 'Test your internet connection speed with VeBuild\'s free and accurate speed test tool.',
    url: 'https://speed.vebuild.com',
    siteName: 'VeBuild Speed Test',
    images: [
      {
        url: '/speed-test-og.png',
        width: 1200,
        height: 630,
        alt: 'VeBuild Speed Test',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VeBuild Speed Test',
    description: 'Test your internet connection speed with VeBuild\'s free and accurate speed test tool.',
    images: ['/speed-test-og.png'],
  },
  robots: 'index, follow',
};

export default function SpeedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://speed.vebuild.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <meta name="theme-color" content="#1f2937" />
      </head>      <body className="antialiased min-h-screen">
        <div className="px-4 sm:px-6 md:px-8 lg:px-12">
          {children}
        </div>
      </body>
    </html>
  );
}
