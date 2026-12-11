import { NextResponse } from 'next/server';
import { getAdminSession, isAdminAuthConfigured } from '@/lib/auth/admin';

export async function GET() {
  const configured = isAdminAuthConfigured();
  const session = await getAdminSession();
  return NextResponse.json({
    configured,
    authenticated: Boolean(session),
    username: session?.username ?? null,
  });
}
