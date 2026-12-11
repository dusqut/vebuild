import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { token } = await req.json();

    if (!token || typeof token !== 'string') {
      return NextResponse.json(
        { success: false, message: 'reCAPTCHA token is required.' },
        { status: 400 }
      );
    }

    const secretKey = process.env.RECAPTCHA_SECRET_KEY?.trim();
    if (!secretKey) {
      return NextResponse.json(
        {
          success: false,
          message: 'reCAPTCHA is not configured on the server.',
        },
        { status: 503 }
      );
    }

    const response = await fetch(
      'https://www.google.com/recaptcha/api/siteverify',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          secret: secretKey,
          response: token,
        }).toString(),
      }
    );

    const data = await response.json();

    if (data.success) {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      {
        success: false,
        message: 'reCAPTCHA verification failed.',
        errors: data['error-codes'],
      },
      { status: 400 }
    );
  } catch (error) {
    console.error('reCAPTCHA validation error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error.' },
      { status: 500 }
    );
  }
}
