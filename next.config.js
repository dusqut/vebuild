/** @type {import('next').NextConfig} */
const nextConfig = {
  // SEO Optimizations
  trailingSlash: false,
  
  // Image optimization
  images: {
    domains: ['vebuild.com', 'speed.vebuild.com', 'llc.vebuild.com'],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Compression
  compress: true,

  // Headers for better SEO and security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/sitemap.xml',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=43200',
          },
        ],
      },
      {
        source: '/robots.txt',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400',
          },
        ],
      },
    ]
  },

  // Safe redirects - only short URLs to subdomains
  async redirects() {
    return [
      // Basic redirects
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/index',
        destination: '/',
        permanent: true,
      },
      // Short URL redirects to subdomains (these are safe)
      {
        source: '/qr',
        destination: 'https://qr.vebuild.com',
        permanent: true,
      },
      {
        source: '/speed',
        destination: 'https://speed.vebuild.com',
        permanent: true,
      },
      {
        source: '/llc',
        destination: 'https://llc.vebuild.com',
        permanent: true,
      },
    ]
  },

  // Experimental features for better performance
  experimental: {
    optimizePackageImports: ['framer-motion', '@react-three/drei', '@react-three/fiber'],
  },
};

module.exports = nextConfig;
