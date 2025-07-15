import { Metadata } from 'next';
import './llc-styles.css';

export const metadata: Metadata = {
  title: {
    template: '%s | VeBuild LLC Formation Services',
    default: 'LLC Formation Services | VeBuild',
  },
  description: 'Professional LLC formation services for all 50 US states. Expert guidance, competitive pricing, and complete documentation support.',
  keywords: [
    'LLC formation',
    'business registration',
    'company formation',
    'registered agent',
    'EIN number',
    'operating agreement',
    'business services',
    'Delaware LLC',
    'Wyoming LLC',
    'Nevada LLC'
  ],
  authors: [{ name: 'VeBuild LLC Formation Services' }],
  creator: 'VeBuild',
  publisher: 'VeBuild',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://llc.vebuild.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://llc.vebuild.com',
    title: 'LLC Formation Services | VeBuild',
    description: 'Professional LLC formation services for all 50 US states. Expert guidance, competitive pricing, and complete documentation support.',
    siteName: 'VeBuild LLC Formation',
    images: [
      {
        url: '/og-llc-image.jpg',
        width: 1200,
        height: 630,
        alt: 'VeBuild LLC Formation Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LLC Formation Services | VeBuild',
    description: 'Professional LLC formation services for all 50 US states. Expert guidance, competitive pricing, and complete documentation support.',
    images: ['/twitter-llc-image.jpg'],
    creator: '@vebuild',
  },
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
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
};

export default function LLCLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Favicon and app icons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        
        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#667eea" />
        <meta name="msapplication-TileColor" content="#667eea" />
        
        {/* Preconnect to external domains for better performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        
        {/* Google Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Josefin+Sans:ital,wght@0,100..700;1,100..700&family=Nanum+Myeongjo:wght@400;700;800&display=swap"
          rel="stylesheet"
        />
        
        {/* Structured Data for LLC Services */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "VeBuild LLC Formation Services",
              "description": "Professional LLC formation services for all 50 US states",
              "url": "https://llc.vebuild.com",
              "logo": "https://llc.vebuild.com/logo.png",
              "image": "https://llc.vebuild.com/og-llc-image.jpg",
              "telephone": "+1-555-LLC-FORM",
              "email": "llc@vebuild.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Colombo",
                "addressCountry": "LK"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "6.9271",
                "longitude": "79.8612"
              },
              "areaServed": [
                {
                  "@type": "Country",
                  "name": "United States"
                }
              ],
              "serviceType": [
                "LLC Formation",
                "Business Registration",
                "Registered Agent Services",
                "EIN Application",
                "Operating Agreement"
              ],
              "priceRange": "$199-$399",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "1250",
                "bestRating": "5",
                "worstRating": "1"
              },
              "offers": [
                {
                  "@type": "Offer",
                  "name": "Starter LLC Package",
                  "description": "Basic LLC formation with essential documents",
                  "price": "199",
                  "priceCurrency": "USD",
                  "availability": "https://schema.org/InStock"
                },
                {
                  "@type": "Offer",
                  "name": "Professional LLC Package",
                  "description": "Most popular package with expedited filing",
                  "price": "299",
                  "priceCurrency": "USD",
                  "availability": "https://schema.org/InStock"
                },
                {
                  "@type": "Offer",
                  "name": "Premium LLC Package",
                  "description": "Complete package with same-day filing",
                  "price": "399",
                  "priceCurrency": "USD",
                  "availability": "https://schema.org/InStock"
                }
              ],
              "sameAs": [
                "https://www.facebook.com/vebuild",
                "https://www.twitter.com/vebuild",
                "https://www.linkedin.com/company/vebuild"
              ]
            })
          }}
        />
        
        {/* FAQ Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "How long does it take to form an LLC?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Processing times vary by state, typically ranging from 1-3 weeks for standard filing. Expedited options are available for faster processing."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Do I need a registered agent?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, all LLCs must have a registered agent in the state of formation. We provide registered agent service with all our packages."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What's the best state to form my LLC?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The best state depends on your business type and goals. Delaware, Wyoming, and Nevada are popular for their business-friendly laws."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can I form an LLC if I'm not a US citizen?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, non-US citizens can form and own LLCs in the United States. There are no citizenship or residency requirements."
                  }
                }
              ]
            })
          }}
        />
        
        {/* Google Analytics or other tracking scripts */}
        {process.env.NODE_ENV === 'production' && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                    page_title: 'LLC Formation Services',
                    custom_map: {
                      'custom_parameter_1': 'llc_subdomain'
                    }
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="llc-subdomain">
        {/* Custom LLC subdomain styling */}
        <div id="llc-root">
          {children}
        </div>
        
        {/* Chat widget or other LLC-specific tools */}
        <div id="llc-chat-widget">
          {/* This could be a specialized chat widget for LLC inquiries */}
        </div>
        
        {/* Schema.org breadcrumb */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://llc.vebuild.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "LLC Formation",
                  "item": "https://llc.vebuild.com/llc"
                }
              ]
            })
          }}
        />
      </body>
    </html>
  );
}
