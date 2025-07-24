
import { NextRequest, NextResponse } from 'next/server';
import { RecaptchaEnterpriseServiceClient } from '@google-cloud/recaptcha-enterprise';

const projectID = "vebuild";
const recaptchaKey = "6LeGBY0rAAAAABqoUJ3gqEdOPlJXEN0dJs2ZLpRU";

async function createAssessment({
  token,
  recaptchaAction,
}: {
  token: string;
  recaptchaAction: string;
}) {
  try {
    console.log('Creating reCAPTCHA Enterprise client...');
    
    // Check if credentials are available
    if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
      console.error('GOOGLE_APPLICATION_CREDENTIALS environment variable not set');
      return { valid: false, score: null, error: 'Server configuration error: Missing credentials' };
    }

    // Make sure GOOGLE_APPLICATION_CREDENTIALS is set in your environment
    const client = new RecaptchaEnterpriseServiceClient();
    const projectPath = client.projectPath(projectID);

    console.log(`Project path: ${projectPath}`);

    const request = {
      assessment: {
        event: {
          token: token,
          siteKey: recaptchaKey,
        },
      },
      parent: projectPath,
    };

    console.log('Sending assessment request to Google...');
    const [response] = await client.createAssessment(request);
    console.log('Assessment response received:', {
      valid: response.tokenProperties?.valid,
      action: response.tokenProperties?.action,
      score: response.riskAnalysis?.score,
      invalidReason: response.tokenProperties?.invalidReason
    });

    if (!response.tokenProperties?.valid) {
      console.log(`The CreateAssessment call failed because the token was: ${response.tokenProperties?.invalidReason}`);
      return { valid: false, score: null, error: `Invalid token: ${response.tokenProperties?.invalidReason}` };
    }

    if (response.tokenProperties.action === recaptchaAction) {
      console.log(`The reCAPTCHA score is: ${response.riskAnalysis?.score}`);
      const score = response.riskAnalysis?.score;
      // Adjust score threshold as needed. 0.7 is a good starting point.
      const isVerified = score !== null && score !== undefined && score >= 0.7;
      return { valid: isVerified, score: score };
    } else {
      console.log("The action attribute in your reCAPTCHA tag does not match the action you are expecting to score");
      return { valid: false, score: null, error: "Action mismatch" };
    }
  } catch (error) {
    console.error("Error creating assessment:", error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return { valid: false, score: null, error: `Assessment failed: ${errorMessage}` };
  }
}

export async function POST(req: NextRequest) {
  try {
    console.log('reCAPTCHA validation request received');
    const { token, action } = await req.json();

    if (!token || !action) {
      console.log('Missing token or action in request');
      return NextResponse.json({ success: false, message: 'Token and action are required.' }, { status: 400 });
    }

    console.log(`Validating reCAPTCHA token for action: ${action}`);
    const assessment = await createAssessment({
      token: token,
      recaptchaAction: action,
    });

    console.log('Assessment result:', assessment);

    if (assessment.valid) {
      console.log(`reCAPTCHA validation successful with score: ${assessment.score}`);
      return NextResponse.json({ success: true, score: assessment.score });
    } else {
      console.log(`reCAPTCHA validation failed: ${assessment.error}`);
      return NextResponse.json({ success: false, message: assessment.error || 'reCAPTCHA validation failed.' }, { status: 400 });
    }
  } catch (error) {
    console.error('reCAPTCHA validation error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error.' }, { status: 500 });
  }
}

