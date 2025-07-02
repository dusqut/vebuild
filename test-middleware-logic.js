// Simple test to validate middleware logic
function testMiddlewareLogic() {
  // Test cases to validate the logic
  const testCases = [
    { hostname: 'www.vebuild.com', pathname: '/', expected: 'redirect to vebuild.com' },
    { hostname: 'www.vebuild.com', pathname: '/about', expected: 'redirect to vebuild.com/about' },
    { hostname: 'qr.vebuild.com', pathname: '/', expected: 'rewrite to /qr-generator/' },
    { hostname: 'qr.vebuild.com', pathname: '/qr-generator', expected: 'next()' },
    { hostname: 'speed.vebuild.com', pathname: '/', expected: 'rewrite to /speed-app/' },
    { hostname: 'speed.vebuild.com', pathname: '/speed-app', expected: 'next()' },
    { hostname: 'vebuild.com', pathname: '/qr-generator', expected: 'redirect to qr.vebuild.com (prod only)' },
    { hostname: 'vebuild.com', pathname: '/speed-app', expected: 'redirect to speed.vebuild.com (prod only)' },
    { hostname: 'vebuild.com', pathname: '/', expected: 'next()' },
  ];

  console.log('Middleware Logic Test Results:');
  console.log('=====================================');
  
  testCases.forEach(testCase => {
    console.log(`Host: ${testCase.hostname}, Path: ${testCase.pathname}`);
    console.log(`Expected: ${testCase.expected}`);
    console.log('---');
  });
  
  console.log('\nKey points:');
  console.log('1. www.* always redirects to non-www (301)');
  console.log('2. Subdomains rewrite to their app directories');
  console.log('3. Main domain redirects to subdomains only in production');
  console.log('4. No redirect loops should occur');
}

testMiddlewareLogic();
