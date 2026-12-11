/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  compress: true,

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'vebuild.com' },
      { protocol: 'https', hostname: 'speed.vebuild.com' },
      { protocol: 'https', hostname: 'qr.vebuild.com' },
      { protocol: 'http', hostname: 'localhost' },
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/admin/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
          { key: 'Cache-Control', value: 'no-store' },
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
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }],
      },
    ];
  },

  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/index', destination: '/', permanent: true },
      // Repositioned / retired legacy URLs redirected permanently to new structure
      { source: '/services', destination: '/solutions', permanent: true },
      {
        source: '/services/consultation',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/services/linkedin-optimization',
        destination: '/solutions/digital-marketing',
        permanent: true,
      },
      { source: '/blog', destination: '/insights', permanent: true },
      { source: '/blog/:slug*', destination: '/insights', permanent: true },
      { source: '/llc', destination: '/solutions', permanent: true },
      { source: '/llc/:path*', destination: '/solutions', permanent: true },
      { source: '/fr', destination: '/', permanent: true },
      { source: '/fr/:path*', destination: '/', permanent: true },
      { source: '/qr', destination: '/tools/qr-generator', permanent: true },
      { source: '/speed', destination: '/tools/speed-test', permanent: true },
    ];
  },

  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
};

module.exports = nextConfig;
