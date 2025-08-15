import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import dynamic from 'next/dynamic';
import { Analytics } from "@vercel/analytics/react";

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
    "VeBuild: Premium web development for immersive, interactive sites with Three.js & React. We build stunning digital experiences to drive engagement.",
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
  manifest: "/site.webmanifest",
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
    title: "VeBuild | Modern Web Development Studio",
    description: "VeBuild: Premium web development for immersive, interactive sites with Three.js & React. We build stunning digital experiences to drive engagement.",
    url: "https://vebuild.com",
    siteName: "VeBuild",
    images: [
      {
        url: "https://vebuild.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VeBuild Web Development Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VeBuild | Modern Web Development Studio",
    description: "VeBuild: Premium web development for immersive, interactive sites with Three.js & React. Stunning digital experiences.",
    creator: "@vebuild",
    images: ["https://vebuild.com/twitter-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '2075072799688741');
              fbq('track', 'PageView');
            `
          }}
        />
        <noscript>
          <img 
            height="1" 
            width="1" 
            style={{display:'none'}}
            src="https://www.facebook.com/tr?id=2075072799688741&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "VeBuild",
            "url": "https://vebuild.com",
            "logo": "https://vebuild.com/logo.png",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+94-74-347-855",
              "contactType": "customer service"
            },
            "sameAs": [
              "https://www.facebook.com/vebuild",
              "https://www.linkedin.com/company/vebuild"
            ]
          }) }}
        />
      </head>
      <body className={playfairDisplay.variable}>
        {children}
        <Analytics />
        <ChatbotWithNoSSR />
      </body>
    </html>
  );
}
