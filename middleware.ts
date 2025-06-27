import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hostname = request.headers.get('host') || '';

  // Extract the base domain to handle local and production environments
  const baseDomain = hostname.replace(/^qr\.|^speed\.|^www\./, '');

  // QR subdomain routing
  if (hostname.startsWith('qr.')) {
    if (pathname.startsWith('/qr-generator')) {
        return NextResponse.rewrite(new URL(pathname, request.url));
    }
    return NextResponse.rewrite(new URL(`/qr-generator${pathname}`, request.url));
  }

  // Speed test subdomain routing
  if (hostname.startsWith('speed.')) {
    if (pathname.startsWith('/speed-app')) {
        return NextResponse.rewrite(new URL(pathname, request.url));
    }
    return NextResponse.rewrite(new URL(`/speed-app${pathname}`, request.url));
  }

  // Redirects from main domain to subdomains
  if (!hostname.startsWith('qr.') && pathname.startsWith('/qr-generator')) {
    const qrUrl = new URL('/', `https://${'qr.' + baseDomain}`);
    return NextResponse.redirect(qrUrl);
  }

  if (!hostname.startsWith('speed.') && pathname.startsWith('/speed-app')) {
    const speedUrl = new URL('/', `https://${'speed.' + baseDomain}`);
    return NextResponse.redirect(speedUrl);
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
