import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hostname = request.headers.get('host') || '';

  // Language detection and redirection
  if (pathname === '/' && !hostname.startsWith('qr.') && !hostname.startsWith('speed.') && !hostname.startsWith('llc.')) {
    const acceptLanguage = request.headers.get('accept-language') || '';
    const preferredLanguage = acceptLanguage.split(',')[0]?.split('-')[0]?.toLowerCase();

    // If French is the preferred language, redirect to /fr
    if (preferredLanguage === 'fr') {
      return NextResponse.redirect(new URL('/fr', request.url));
    }
  }

  // QR subdomain routing - ONLY rewrites, absolutely NO redirects
  if (hostname.startsWith('qr.')) {
    // If already accessing qr-generator paths, just continue
    if (pathname.startsWith('/qr-generator')) {
      return NextResponse.next();
    }
    // For root or other paths, rewrite to qr-generator
    return NextResponse.rewrite(new URL(`/qr-generator${pathname}`, request.url));
  }

  // Speed test subdomain routing - ONLY rewrites, absolutely NO redirects
  if (hostname.startsWith('speed.')) {
    // If already accessing speed-app paths, just continue
    if (pathname.startsWith('/speed-app')) {
      return NextResponse.next();
    }
    // For root or other paths, rewrite to speed-app
    return NextResponse.rewrite(new URL(`/speed-app${pathname}`, request.url));
  }

  // LLC subdomain routing - ONLY rewrites, absolutely NO redirects
  if (hostname.startsWith('llc.')) {
    // If already accessing llc paths, just continue
    if (pathname.startsWith('/llc')) {
      return NextResponse.next();
    }
    // For root or other paths, rewrite to llc
    return NextResponse.rewrite(new URL(`/llc${pathname}`, request.url));
  }

  // For main domain (vebuild.com), just continue normally - NO redirects to subdomains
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
