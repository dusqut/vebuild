import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  createSessionToken,
  getAdminCookieOptions,
  isAdminAuthConfigured,
  verifyAdminCredentials,
} from '@/lib/auth/admin';
import { checkRateLimit, getClientIp } from '@/lib/security/rate-limit';

export async function POST(request: NextRequest) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        message:
          'Admin authentication is not configured. Set ADMIN_PASSWORD in your environment variables.',
      },
      { status: 503 }
    );
  }

  const ip = getClientIp(request.headers);
  const rate = checkRateLimit('admin-login', ip, 10, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Too many login attempts. Please wait 15 minutes and try again.',
      },
      {
        status: 429,
        headers: { 'Retry-After': String(rate.retryAfterSeconds) },
      }
    );
  }

  try {
    const body = (await request.json()) as {
      username?: string;
      password?: string;
    };

    const username = typeof body.username === 'string' ? body.username : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!verifyAdminCredentials(username, password)) {
      return NextResponse.json(
        { ok: false, message: 'Invalid username or password.' },
        { status: 401 }
      );
    }

    const token = createSessionToken(username.trim());
    const response = NextResponse.json({
      ok: true,
      username: username.trim(),
    });
    response.cookies.set(ADMIN_SESSION_COOKIE, token, getAdminCookieOptions());
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid request.' },
      { status: 400 }
    );
  }
}
