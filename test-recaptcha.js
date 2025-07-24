// Test script for reCAPTCHA Enterprise
const { RecaptchaEnterpriseServiceClient } = require('@google-cloud/recaptcha-enterprise');

const projectID = "vebuild";
const recaptchaKey = "6LeGBY0rAAAAABqoUJ3gqEdOPlJXEN0dJs2ZLpRU";

async function testRecaptchaSetup() {
  try {
    console.log('Testing reCAPTCHA Enterprise setup...');
    
    // Check if credentials are available
    if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
      console.error('❌ GOOGLE_APPLICATION_CREDENTIALS environment variable not set');
      console.log('Set it with: $env:GOOGLE_APPLICATION_CREDENTIALS="./service-account-key.json"');
      return;
    }
    
    console.log('✅ Credentials found:', process.env.GOOGLE_APPLICATION_CREDENTIALS);
    
    // Create client
    const client = new RecaptchaEnterpriseServiceClient();
    const projectPath = client.projectPath(projectID);
    
    console.log('✅ Client created successfully');
    console.log('📍 Project path:', projectPath);
    
    // Try to create a test assessment (this will fail with invalid token, but shows if the API works)
    const request = {
      assessment: {
        event: {
          token: 'test-token-invalid',
          siteKey: recaptchaKey,
        },
      },
      parent: projectPath,
    };
    
    console.log('🧪 Testing API connection...');
    try {
      const [response] = await client.createAssessment(request);
      console.log('✅ API connection successful');
      console.log('📊 Response (expected to be invalid):', {
        valid: response.tokenProperties?.valid,
        invalidReason: response.tokenProperties?.invalidReason
      });
    } catch (apiError) {
      console.error('❌ API Error:', apiError.message);
    }
    
  } catch (error) {
    console.error('❌ Setup Error:', error.message);
  }
}

// Set environment variable if not set
if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account-key.json';
}

testRecaptchaSetup();
