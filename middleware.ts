import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname, protocol } = request.nextUrl;
  const hostname = request.headers.get('host') || '';

  // Check if this is the speed subdomain
  if (hostname.startsWith('speed.')) {
    // If accessing speed subdomain, serve the speed test app
    if (pathname === '/') {
      // Rewrite root path to speed test
      return NextResponse.rewrite(new URL('/speed-app', request.url));
    }
    
    // For other paths on speed subdomain, also rewrite to speed-app
    if (!pathname.startsWith('/speed-app') && !pathname.startsWith('/_next') && !pathname.startsWith('/api')) {
      return NextResponse.rewrite(new URL(`/speed-app${pathname}`, request.url));
    }
  }

  // For main domain, continue as normal but block /speed path
  if (pathname.startsWith('/speed') && !hostname.startsWith('speed.')) {
    // Redirect /speed to speed subdomain
    const speedUrl = new URL(request.url);
    speedUrl.hostname = `speed.${hostname}`;
    speedUrl.pathname = '/';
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
