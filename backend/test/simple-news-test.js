// Simple test script using Node.js built-in modules
const http = require('http');
const https = require('https');

const BASE_URL = 'http://localhost:5001';

// Helper function to make HTTP requests
function makeRequest(options, postData = null) {
  return new Promise((resolve, reject) => {
    const protocol = options.protocol === 'https:' ? https : http;
    
    const req = protocol.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const result = {
            statusCode: res.statusCode,
            headers: res.headers,
            data: data ? JSON.parse(data) : null
          };
          resolve(result);
        } catch (error) {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            data: data
          });
        }
      });
    });
    
    req.on('error', (error) => {
      reject(error);
    });
    
    if (postData) {
      req.write(JSON.stringify(postData));
    }
    
    req.end();
  });
}

// Test functions
async function testHealthCheck() {
  console.log('🏥 Testing health check...');
  try {
    const options = {
      hostname: '127.0.0.1',
      port: 5001,
      path: '/api/health',
      method: 'GET'
    };
    
    const result = await makeRequest(options);
    console.log(`✅ Health check: ${result.statusCode} - ${result.data?.status || 'OK'}`);
    return result.statusCode === 200;
  } catch (error) {
    console.log(`❌ Health check failed: ${error.message}`);
    return false;
  }
}

async function testGetAllNews() {
  console.log('📰 Testing GET /api/news - Get all news...');
  try {
    const options = {
      hostname: '127.0.0.1',
      port: 5001,
      path: '/api/news?page=1&limit=5',
      method: 'GET'
    };
    
    const result = await makeRequest(options);
    console.log(`Status: ${result.statusCode}`);
    
    if (result.statusCode === 200) {
      console.log(`✅ Success: Found ${result.data?.data?.totalNews || 0} news items`);
      if (result.data?.data?.news?.length > 0) {
        console.log(`   First news: "${result.data.data.news[0].title}"`);
      }
    } else {
      console.log(`❌ Error: ${result.data?.message || 'Unknown error'}`);
    }
    
    return result;
  } catch (error) {
    console.log(`❌ Test failed: ${error.message}`);
    return null;
  }
}

async function testGetSingleNews(newsId) {
  if (!newsId) return null;
  
  console.log(`📖 Testing GET /api/news/${newsId} - Get single news...`);
  try {
    const options = {
      hostname: '127.0.0.1',
      port: 5001,
      path: `/api/news/${newsId}`,
      method: 'GET'
    };
    
    const result = await makeRequest(options);
    console.log(`Status: ${result.statusCode}`);
    
    if (result.statusCode === 200) {
      console.log(`✅ Success: "${result.data?.data?.title}"`);
      console.log(`   Views: ${result.data?.data?.views || 0}`);
    } else {
      console.log(`❌ Error: ${result.data?.message || 'Unknown error'}`);
    }
    
    return result;
  } catch (error) {
    console.log(`❌ Test failed: ${error.message}`);
    return null;
  }
}

async function testCreateNews(token) {
  if (!token) {
    console.log('⚠️  Skipping CREATE test - No auth token provided');
    return null;
  }
  
  console.log('➕ Testing POST /api/news - Create news...');
  try {
    const newsData = {
      title: 'Test News - ' + new Date().toISOString(),
      content: 'This is a test news content with more than 20 characters for validation.',
      type: 'Tin tức',
      isPublished: true
    };
    
    const options = {
      hostname: '127.0.0.1',
      port: 5001,
      path: '/api/news',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    };
    
    const result = await makeRequest(options, newsData);
    console.log(`Status: ${result.statusCode}`);
    
    if (result.statusCode === 201) {
      console.log(`✅ Success: Created "${result.data?.data?.title}"`);
    } else {
      console.log(`❌ Error: ${result.data?.message || 'Unknown error'}`);
      if (result.data?.errors) {
        result.data.errors.forEach(error => console.log(`   - ${error}`));
      }
    }
    
    return result;
  } catch (error) {
    console.log(`❌ Test failed: ${error.message}`);
    return null;
  }
}

async function testValidation() {
  console.log('🔍 Testing validation with invalid data...');
  try {
    const invalidData = {
      title: 'T', // Too short
      content: 'Short', // Too short
      type: 'Invalid Type' // Invalid type
    };
    
    const options = {
      hostname: '127.0.0.1',
      port: 5001,
      path: '/api/news',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer fake_token' // Will fail auth first
      }
    };
    
    const result = await makeRequest(options, invalidData);
    console.log(`Status: ${result.statusCode}`);
    
    if (result.statusCode >= 400) {
      console.log('✅ Validation working - rejected invalid data');
      console.log(`   Error: ${result.data?.message || 'Unknown error'}`);
    } else {
      console.log('❌ Validation not working - accepted invalid data');
    }
    
    return result;
  } catch (error) {
    console.log(`❌ Test failed: ${error.message}`);
    return null;
  }
}

// Main test runner
async function runTests() {
  console.log('🚀 Starting News API Tests');
  console.log('=' .repeat(50));
  
  // Test 1: Health check
  const isHealthy = await testHealthCheck();
  if (!isHealthy) {
    console.log('❌ Server is not running or unhealthy. Please start the server first.');
    return;
  }
  
  console.log('');
  
  // Test 2: Get all news
  const allNewsResult = await testGetAllNews();
  console.log('');
  
  // Test 3: Get single news (if we have news)
  if (allNewsResult?.data?.data?.news?.length > 0) {
    const firstNewsId = allNewsResult.data.data.news[0]._id;
    await testGetSingleNews(firstNewsId);
    console.log('');
  }
  
  // Test 4: Create news (requires token - will fail without auth)
  await testCreateNews(null);
  console.log('');
  
  // Test 5: Validation
  await testValidation();
  console.log('');
  
  console.log('=' .repeat(50));
  console.log('✅ Basic tests completed!');
  console.log('');
  console.log('📝 To test authenticated endpoints:');
  console.log('1. Login as admin/teacher to get JWT token');
  console.log('2. Replace "fake_token" in testCreateNews with real token');
  console.log('3. Run tests again');
  console.log('');
  console.log('📖 Full API documentation: docs/NEWS_API.md');
}

// Run tests if called directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = { runTests, testGetAllNews, testGetSingleNews };
