import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    console.log('Standard reCAPTCHA validation request received');
    const { token } = await req.json();

    if (!token) {
      console.log('Missing token in request');
      return NextResponse.json({ success: false, message: 'reCAPTCHA token is required.' }, { status: 400 });
    }

    // Using Google's test secret key for development - replace with your actual secret key
    const secretKey = process.env.RECAPTCHA_SECRET_KEY || '6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe';

    const verifyUrl = `https://www.google.com/recaptcha/api/siteverify`;

    console.log('Verifying reCAPTCHA token with Google...');
    const response = await fetch(verifyUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `secret=${secretKey}&response=${token}`,
    });

    const data = await response.json();
    console.log('Google reCAPTCHA verification response:', data);

    if (data.success) {
      console.log('reCAPTCHA verification successful');
      return NextResponse.json({ success: true });
    } else {
      console.log('reCAPTCHA verification failed:', data['error-codes']);
      return NextResponse.json({ 
        success: false, 
        message: 'reCAPTCHA verification failed.',
        errors: data['error-codes']
      }, { status: 400 });
    }
  } catch (error) {
    console.error('reCAPTCHA validation error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error.' }, { status: 500 });
  }
}
