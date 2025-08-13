// Test script with authentication
const http = require('http');

const PORT = 5001;
const HOST = '127.0.0.1';

// Helper function to make HTTP requests
function makeRequest(options, postData = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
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

// Login to get auth token
async function login(username, password) {
  console.log(`🔐 Attempting login for user: ${username}`);
  
  try {
    const options = {
      hostname: HOST,
      port: PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    const result = await makeRequest(options, { username, password });
    
    if (result.statusCode === 200 && result.data?.token) {
      console.log(`✅ Login successful! User: ${result.data.user?.fullName || username}`);
      console.log(`   Role: ${result.data.user?.role}`);
      return result.data.token;
    } else {
      console.log(`❌ Login failed: ${result.data?.message || 'Unknown error'}`);
      return null;
    }
  } catch (error) {
    console.log(`❌ Login error: ${error.message}`);
    return null;
  }
}

// Test creating news with real token
async function testCreateNewsWithAuth(token) {
  console.log('➕ Testing POST /api/news with authentication...');
  
  try {
    const newsData = {
      title: 'Tin tức test tự động - ' + new Date().toLocaleDateString('vi-VN'),
      content: 'Đây là nội dung tin tức được tạo bởi script test tự động. Nội dung này đủ dài để pass validation với hơn 20 ký tự.',
      type: 'Tin tức',
      isPublished: true,
      imageUrl: 'https://example.com/test-image.jpg'
    };
    
    const options = {
      hostname: HOST,
      port: PORT,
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
      console.log(`✅ Success: Created news "${result.data?.data?.title}"`);
      console.log(`   ID: ${result.data?.data?._id}`);
      console.log(`   Author: ${result.data?.data?.author?.fullName}`);
      return result.data?.data;
    } else {
      console.log(`❌ Error: ${result.data?.message || 'Unknown error'}`);
      if (result.data?.errors) {
        result.data.errors.forEach(error => console.log(`   - ${error}`));
      }
      return null;
    }
  } catch (error) {
    console.log(`❌ Test failed: ${error.message}`);
    return null;
  }
}

// Test updating news
async function testUpdateNews(token, newsId) {
  console.log(`✏️ Testing PUT /api/news/${newsId}...`);
  
  try {
    const updateData = {
      title: 'Tin tức đã được cập nhật - ' + new Date().toLocaleTimeString('vi-VN'),
      content: 'Nội dung tin tức này đã được cập nhật bởi script test. Đây là phiên bản mới của tin tức.',
      isPublished: false // Change to draft
    };
    
    const options = {
      hostname: HOST,
      port: PORT,
      path: `/api/news/${newsId}`,
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    };
    
    const result = await makeRequest(options, updateData);
    console.log(`Status: ${result.statusCode}`);
    
    if (result.statusCode === 200) {
      console.log(`✅ Success: Updated news "${result.data?.data?.title}"`);
      console.log(`   Published: ${result.data?.data?.isPublished}`);
      return result.data?.data;
    } else {
      console.log(`❌ Error: ${result.data?.message || 'Unknown error'}`);
      return null;
    }
  } catch (error) {
    console.log(`❌ Test failed: ${error.message}`);
    return null;
  }
}

// Test toggle publish status
async function testTogglePublish(token, newsId) {
  console.log(`🔄 Testing PATCH /api/news/${newsId}/toggle-publish...`);
  
  try {
    const options = {
      hostname: HOST,
      port: PORT,
      path: `/api/news/${newsId}/toggle-publish`,
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    };
    
    const result = await makeRequest(options);
    console.log(`Status: ${result.statusCode}`);
    
    if (result.statusCode === 200) {
      console.log(`✅ Success: ${result.data?.message}`);
      console.log(`   Published: ${result.data?.data?.isPublished}`);
      return result.data?.data;
    } else {
      console.log(`❌ Error: ${result.data?.message || 'Unknown error'}`);
      return null;
    }
  } catch (error) {
    console.log(`❌ Test failed: ${error.message}`);
    return null;
  }
}

// Test delete news
async function testDeleteNews(token, newsId) {
  console.log(`🗑️ Testing DELETE /api/news/${newsId}...`);
  
  try {
    const options = {
      hostname: HOST,
      port: PORT,
      path: `/api/news/${newsId}`,
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    };
    
    const result = await makeRequest(options);
    console.log(`Status: ${result.statusCode}`);
    
    if (result.statusCode === 200) {
      console.log(`✅ Success: ${result.data?.message}`);
      return true;
    } else {
      console.log(`❌ Error: ${result.data?.message || 'Unknown error'}`);
      return false;
    }
  } catch (error) {
    console.log(`❌ Test failed: ${error.message}`);
    return false;
  }
}

// Main test with authentication
async function runAuthenticatedTests() {
  console.log('🚀 Starting Authenticated News API Tests');
  console.log('=' .repeat(60));
  
  // Try to login (you'll need to provide valid credentials)
  console.log('Please provide admin/teacher credentials for testing:');
  console.log('(You can modify this script to use hardcoded test credentials)');
  
  // Example login attempts - modify these with real credentials
  const testCredentials = [
    { username: 'admin', password: 'admin123' },
    { username: 'teacher1', password: 'teacher123' },
    { username: 'ptit_admin', password: 'admin123' }
  ];
  
  let token = null;
  
  for (const cred of testCredentials) {
    token = await login(cred.username, cred.password);
    if (token) break;
    console.log('');
  }
  
  if (!token) {
    console.log('❌ Could not login with test credentials.');
    console.log('💡 To test authenticated endpoints:');
    console.log('   1. Create an admin user first');
    console.log('   2. Update testCredentials in this script');
    console.log('   3. Run the script again');
    return;
  }
  
  console.log('');
  
  // Test 1: Create news
  const createdNews = await testCreateNewsWithAuth(token);
  console.log('');
  
  if (createdNews && createdNews._id) {
    // Test 2: Update news
    await testUpdateNews(token, createdNews._id);
    console.log('');
    
    // Test 3: Toggle publish status
    await testTogglePublish(token, createdNews._id);
    console.log('');
    
    // Test 4: Get the news we created
    console.log(`📖 Testing GET /api/news/${createdNews._id}...`);
    const options = {
      hostname: HOST,
      port: PORT,
      path: `/api/news/${createdNews._id}`,
      method: 'GET'
    };
    
    try {
      const result = await makeRequest(options);
      if (result.statusCode === 200) {
        console.log(`✅ Success: "${result.data?.data?.title}"`);
        console.log(`   Views: ${result.data?.data?.views}`);
        console.log(`   Published: ${result.data?.data?.isPublished}`);
      }
    } catch (error) {
      console.log(`❌ Error getting news: ${error.message}`);
    }
    console.log('');
    
    // Test 5: Delete news (cleanup)
    await testDeleteNews(token, createdNews._id);
  }
  
  console.log('');
  console.log('=' .repeat(60));
  console.log('✅ Authenticated tests completed!');
}

if (require.main === module) {
  runAuthenticatedTests().catch(console.error);
}

module.exports = { runAuthenticatedTests, login };
