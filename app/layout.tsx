import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import dynamic from 'next/dynamic';

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ['normal', 'italic'],
  weight: ['400', '700']
});

// Dynamically import the Chatbot component to avoid SSR issues
const ChatbotWithNoSSR = dynamic(
  () => import('../components/Chatbot'),
  { ssr: false }
);

export const metadata: Metadata = {
  metadataBase: new URL('https://vebuild.com'),
  title: {
    default: "VeBuild | Modern Web Development Studio",
    template: "%s | VeBuild"
  },
  description:
    "VeBuild is a premium web development studio specializing in immersive, interactive websites using Three.js, React, and WebGL. We create stunning digital experiences that drive engagement and conversions.",
  keywords: [
    "web development studio",
    "Three.js development",
    "React web development", 
    "WebGL websites",
    "interactive web design",
    "3D web experiences",
    "modern web development",
    "responsive web design",
    "custom web applications",
    "frontend development agency"
  ],
  authors: [{ name: "VeBuild Team" }],
  creator: "VeBuild Web Development Studio",
  publisher: "VeBuild",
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
    type: "website",
    locale: "en_US",
    url: "https://vebuild.com",
    title: "VeBuild | Modern Web Development Studio - Three.js & React Experts",
    description:
      "Elevate your digital presence with VeBuild. We build stunning, interactive websites using Three.js, React, and modern web technologies that drive real business results.",
    siteName: "VeBuild",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VeBuild - Modern Web Development Studio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "VeBuild | Modern Web Development Studio",
    description: "Stunning interactive websites using Three.js, React & WebGL",
    images: ["/og-image.jpg"],
    creator: "@vebuild"
  },
  verification: {
    google: "your-google-site-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code"
  },
  alternates: {
    canonical: "https://vebuild.com"
  }
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">      <head>
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        
        {/* DNS prefetch for faster loading */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        
        {/* Structured Data - Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "VeBuild",
              "alternateName": "VeBuild Web Development Studio",
              "url": "https://vebuild.com",
              "logo": "https://vebuild.com/logo.png",
              "description": "Premium web development studio specializing in Three.js, React, and WebGL interactive experiences",
              "foundingDate": "2023",
              "areaServed": "Global",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Web Development Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Custom Web Development",
                      "description": "Bespoke website development using modern technologies"
                    }
                  },
                  {
                    "@type": "Offer", 
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Three.js Development",
                      "description": "Interactive 3D web experiences and WebGL applications"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service", 
                      "name": "React Development",
                      "description": "Modern React applications and single-page applications"
                    }
                  }
                ]
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1-555-VEBUILD",
                "contactType": "customer service",
                "availableLanguage": "English"
              },
              "sameAs": [
                "https://github.com/vebuild",
                "https://linkedin.com/company/vebuild", 
                "https://twitter.com/vebuild"
              ]
            })
          }}
        />

        {/* Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "VeBuild",
              "url": "https://vebuild.com",
              "description": "Modern web development studio specializing in Three.js, React, and interactive web experiences",
              "publisher": {
                "@type": "Organization",
                "name": "VeBuild"
              },
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://vebuild.com/search?q={search_term_string}"
                },
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />

        {/* Professional Service Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "VeBuild Web Development Studio",
              "image": "https://vebuild.com/logo.png",
              "description": "Professional web development services specializing in Three.js, React, and modern web technologies",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "37.7749",
                "longitude": "-122.4194"
              },
              "url": "https://vebuild.com",
              "telephone": "+1-555-VEBUILD",
              "priceRange": "$$$$",
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday", 
                  "Wednesday",
                  "Thursday",
                  "Friday"
                ],
                "opens": "09:00",
                "closes": "18:00"
              },
              "serviceType": [
                "Web Development",
                "Three.js Development", 
                "React Development",
                "WebGL Applications",
                "Interactive Web Design"
              ]
            })
          }}
        />

        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PMTJ5G5B');`
        }} />
        {/* End Google Tag Manager */}
        
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-71PBC14TNG"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-71PBC14TNG');
          `
        }} />
        {/* End Google tag (gtag.js) */}
      </head>
      <body className={`${playfairDisplay.variable} antialiased`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-PMTJ5G5B"
            height="0" 
            width="0" 
            style={{display: 'none', visibility: 'hidden'}}
          />        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {children}        {/* Chatbot component */}
        <ChatbotWithNoSSR initialMessage="Hello! 👋 I'm VeBuild's virtual assistant. How can I help you today?" primaryColor="#0f0f0f" />
      </body>
    </html>
  );
}
