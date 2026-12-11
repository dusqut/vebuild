import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hostname = request.headers.get('host') || '';

  // Retain functional utility subdomain rewrites without breaking existing links
  if (hostname.startsWith('qr.')) {
    if (pathname.startsWith('/qr-generator')) {
      return NextResponse.next();
    }
    return NextResponse.rewrite(
      new URL(`/qr-generator${pathname}`, request.url)
    );
  }

  if (hostname.startsWith('speed.')) {
    if (pathname.startsWith('/speed-app')) {
      return NextResponse.next();
    }
    return NextResponse.rewrite(new URL(`/speed-app${pathname}`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
