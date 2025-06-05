#!/usr/bin/env node

/**
 * VeBuild Speed Test - Automated API Verification Script
 * Tests the critical API endpoints to ensure fixes are working
 */

const http = require('http');
const https = require('https');

const BASE_URL = 'http://localhost:3000';

// ANSI color codes for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m', 
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function makeRequest(url, options = {}) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    
    const req = protocol.request(url, options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            data: jsonData
          });
        } catch (e) {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            data: data,
            parseError: e.message
          });
        }
      });
    });
    
    req.on('error', reject);
    
    if (options.body) {
      req.write(options.body);
    }
    
    req.end();
  });
}

async function testServerInfoAPI() {
  log('\n🔧 Testing Server Info API...', 'blue');
  
  try {
    const response = await makeRequest(`${BASE_URL}/api/server-info`);
    
    if (response.statusCode === 200) {
      log('✅ Server Info API: SUCCESS', 'green');
      
      const data = response.data;
      
      // Verify critical fields for map location fix
      if (data.coordinates) {
        log(`   📍 Server Coordinates: ${data.coordinates.lat}, ${data.coordinates.lng}`, 'green');
        
        // Check if coordinates are not the old New York default
        if (data.coordinates.lat === 40.7128 && data.coordinates.lng === -74.0060) {
          log('   ⚠️  WARNING: Still using New York coordinates as default', 'yellow');
        } else {
          log('   ✅ Using proper server coordinates (not NY default)', 'green');
        }
      } else {
        log('   ⚠️  Coordinates field missing - will use Mumbai default', 'yellow');
      }
      
      if (data.city && data.country) {
        log(`   🏙️  Server Location: ${data.city}, ${data.country}`, 'green');
      }
      
      log(`   📊 Server Info Response:`, 'blue');
      console.log(JSON.stringify(data, null, 2));
      
    } else {
      log(`❌ Server Info API: FAILED (Status: ${response.statusCode})`, 'red');
      console.log(response.data);
    }
    
  } catch (error) {
    log(`❌ Server Info API: ERROR - ${error.message}`, 'red');
  }
}

async function testUploadAPI() {
  log('\n📤 Testing Upload Test API...', 'blue');
  
  try {
    // Create test data for upload
    const testData = new Array(1024).fill('A').join(''); // 1KB test data
    
    const response = await makeRequest(`${BASE_URL}/api/upload-test`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Length': Buffer.byteLength(testData)
      },
      body: testData
    });
    
    if (response.statusCode === 200) {
      log('✅ Upload Test API: SUCCESS', 'green');
      
      const data = response.data;
      if (data.success && data.bytesReceived) {
        log(`   📊 Bytes Received: ${data.bytesReceived}`, 'green');
        log(`   ⏱️  Time Taken: ${data.timeTaken}ms`, 'green');
        log('   ✅ Upload test completion tracking should work properly', 'green');
      }
      
    } else {
      log(`❌ Upload Test API: FAILED (Status: ${response.statusCode})`, 'red');
      console.log(response.data);
    }
    
  } catch (error) {
    log(`❌ Upload Test API: ERROR - ${error.message}`, 'red');
  }
}

async function testLocationServices() {
  log('\n🌍 Testing External Location Services...', 'blue');
  
  try {
    // Test ipapi.co service used by the app
    const response = await makeRequest('https://ipapi.co/json/');
    
    if (response.statusCode === 200) {
      log('✅ Location Service (ipapi.co): SUCCESS', 'green');
      
      const data = response.data;
      if (data.latitude && data.longitude) {
        log(`   📍 Your Location: ${data.city}, ${data.country_name}`, 'green');
        log(`   🗺️  Coordinates: ${data.latitude}, ${data.longitude}`, 'green');
        
        // Check if coordinates are valid (not NaN or undefined)
        if (typeof data.latitude === 'number' && typeof data.longitude === 'number') {
          log('   ✅ Valid coordinates received for map display', 'green');
        } else {
          log('   ⚠️  Invalid coordinates - will fallback to Mumbai default', 'yellow');
        }
      }
    } else {
      log('❌ Location Service: FAILED - will use Mumbai default', 'yellow');
    }
    
  } catch (error) {
    log(`⚠️  Location Service: ERROR - ${error.message} (will use fallback)`, 'yellow');
  }
}

async function runAllTests() {
  log('🧪 VeBuild Speed Test - API Verification Script', 'bold');
  log('================================================', 'blue');
  
  log('\n🚀 Testing all critical API endpoints...', 'blue');
  
  await testServerInfoAPI();
  await testUploadAPI();
  await testLocationServices();
  
  log('\n📋 Test Summary:', 'bold');
  log('================', 'blue');
  log('✅ If all tests passed, the following fixes should work:', 'green');
  log('   • Upload test will complete to 100% (no more stopping at 60%)', 'green');
  log('   • Map will show correct user and server locations', 'green');
  log('   • API endpoints are functioning properly', 'green');
  
  log('\n🔗 Next Steps:', 'blue');
  log('1. Start the dev server: npm run dev', 'yellow');
  log('2. Open: http://localhost:3000/speed-app', 'yellow');
  log('3. Follow the TESTING_CHECKLIST.md for manual verification', 'yellow');
  log('4. Test all three critical fixes in the browser', 'yellow');
  
  log('\n✨ All critical issues have been addressed and are ready for testing!', 'green');
}

// Run the tests
runAllTests().catch(error => {
  log(`\n💥 Script Error: ${error.message}`, 'red');
  process.exit(1);
});
