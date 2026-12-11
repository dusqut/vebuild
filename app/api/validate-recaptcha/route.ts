import { NextRequest, NextResponse } from 'next/server';
import { RecaptchaEnterpriseServiceClient } from '@google-cloud/recaptcha-enterprise';

export async function POST(req: NextRequest) {
  try {
    const projectID = process.env.GOOGLE_CLOUD_PROJECT_ID?.trim();
    const recaptchaKey = process.env.NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_KEY?.trim();

    if (!process.env.GOOGLE_APPLICATION_CREDENTIALS || !projectID || !recaptchaKey) {
      return NextResponse.json(
        {
          success: false,
          message: 'reCAPTCHA Enterprise is not configured on the server.',
        },
        { status: 503 }
      );
    }

    const { token, action } = await req.json();
    if (!token || !action) {
      return NextResponse.json(
        { success: false, message: 'Token and action are required.' },
        { status: 400 }
      );
    }

    const client = new RecaptchaEnterpriseServiceClient();
    const projectPath = client.projectPath(projectID);
    const [response] = await client.createAssessment({
      assessment: { event: { token, siteKey: recaptchaKey } },
      parent: projectPath,
    });

    if (!response.tokenProperties?.valid) {
      return NextResponse.json(
        {
          success: false,
          message: `Invalid token: ${response.tokenProperties?.invalidReason}`,
        },
        { status: 400 }
      );
    }

    if (response.tokenProperties.action !== action) {
      return NextResponse.json(
        { success: false, message: 'Action mismatch.' },
        { status: 400 }
      );
    }

    const score = response.riskAnalysis?.score ?? 0;
    if (score >= 0.7) {
      return NextResponse.json({ success: true, score });
    }

    return NextResponse.json(
      { success: false, message: 'reCAPTCHA verification failed.' },
      { status: 400 }
    );
  } catch (error) {
    console.error('reCAPTCHA Enterprise validation error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error.' },
      { status: 500 }
    );
  }
}
