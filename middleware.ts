import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hostname = request.headers.get('host') || '';

  // Extract the base domain to handle local and production environments
  const baseDomain = hostname.replace(/^qr\.|^speed\.|^www\./, '');
  
  // Check if we're in a development environment
  const isDev = process.env.NODE_ENV === 'development' || hostname.includes('localhost');

  // Handle www to non-www redirect FIRST to prevent loops
  if (hostname.startsWith('www.')) {
    const canonicalUrl = new URL(pathname + request.nextUrl.search, `https://${baseDomain}`);
    return NextResponse.redirect(canonicalUrl, { status: 301 });
  }

  // QR subdomain routing
  if (hostname.startsWith('qr.')) {
    // If already accessing qr-generator paths, just continue
    if (pathname.startsWith('/qr-generator')) {
      return NextResponse.next();
    }
    // For root or other paths, rewrite to qr-generator
    return NextResponse.rewrite(new URL(`/qr-generator${pathname}`, request.url));
  }

  // Speed test subdomain routing
  if (hostname.startsWith('speed.')) {
    // If already accessing speed-app paths, just continue
    if (pathname.startsWith('/speed-app')) {
      return NextResponse.next();
    }
    // For root or other paths, rewrite to speed-app
    return NextResponse.rewrite(new URL(`/speed-app${pathname}`, request.url));
  }

  // Only do main domain to subdomain redirects in production
  if (!isDev) {
    // Redirects from main domain to subdomains
    if (!hostname.startsWith('qr.') && pathname.startsWith('/qr-generator')) {
      const subPath = pathname === '/qr-generator' ? '' : pathname.replace('/qr-generator', '');
      const qrUrl = new URL(subPath || '/', `https://qr.${baseDomain}`);
      return NextResponse.redirect(qrUrl, { status: 301 });
    }

    if (!hostname.startsWith('speed.') && pathname.startsWith('/speed-app')) {
      const subPath = pathname === '/speed-app' ? '' : pathname.replace('/speed-app', '');
      const speedUrl = new URL(subPath || '/', `https://speed.${baseDomain}`);
      return NextResponse.redirect(speedUrl, { status: 301 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
