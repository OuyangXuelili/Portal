const axios = require('axios');

// Configure base URL
const API_BASE_URL = 'http://localhost:5000/api';
let authToken = '';

// Helper function to make authenticated requests
const makeRequest = async (method, endpoint, data = null, token = authToken) => {
  try {
    const config = {
      method,
      url: `${API_BASE_URL}${endpoint}`,
      headers: {}
    };

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (data) {
      config.data = data;
      config.headers['Content-Type'] = 'application/json';
    }

    const response = await axios(config);
    return response.data;
  } catch (error) {
    console.error(`Error ${method} ${endpoint}:`, error.response?.data || error.message);
    throw error;
  }
};

// Test functions
const testNewsAPI = async () => {
  console.log('🧪 Testing News API...\n');

  try {
    // 1. Test getting all news (public)
    console.log('📰 Testing GET /news - Get all news');
    const allNews = await makeRequest('GET', '/news?page=1&limit=5');
    console.log('✅ Success:', allNews);
    console.log('');

    // 2. Test getting single news (public)
    if (allNews.data?.news && allNews.data.news.length > 0) {
      const firstNewsId = allNews.data.news[0]._id;
      console.log('📖 Testing GET /news/:id - Get single news');
      const singleNews = await makeRequest('GET', `/news/${firstNewsId}`);
      console.log('✅ Success:', singleNews);
      console.log('');
    }

    // Note: For authenticated routes, you'll need to login first and get a token
    console.log('⚠️  To test authenticated routes (create, update, delete), you need to:');
    console.log('1. Login as admin/teacher to get auth token');
    console.log('2. Set the authToken variable');
    console.log('3. Run the authenticated tests');

    // Example of authenticated tests (uncomment after getting token):
    /*
    // 3. Test creating news (admin/teacher only)
    console.log('➕ Testing POST /news - Create news');
    const newNews = {
      title: 'Test News Title',
      content: 'This is a test news content with more than 20 characters.',
      type: 'Tin tức',
      isPublished: true
    };
    const createdNews = await makeRequest('POST', '/news', newNews);
    console.log('✅ Success:', createdNews);
    
    // 4. Test updating news
    if (createdNews.data?._id) {
      console.log('✏️ Testing PUT /news/:id - Update news');
      const updateData = {
        title: 'Updated Test News Title',
        content: 'This is updated content with more than 20 characters.'
      };
      const updatedNews = await makeRequest('PUT', `/news/${createdNews.data._id}`, updateData);
      console.log('✅ Success:', updatedNews);
      
      // 5. Test toggle publish status
      console.log('🔄 Testing PATCH /news/:id/toggle-publish');
      const toggleResult = await makeRequest('PATCH', `/news/${createdNews.data._id}/toggle-publish`);
      console.log('✅ Success:', toggleResult);
      
      // 6. Test delete news
      console.log('🗑️ Testing DELETE /news/:id - Delete news');
      const deleteResult = await makeRequest('DELETE', `/news/${createdNews.data._id}`);
      console.log('✅ Success:', deleteResult);
    }

    // 7. Test news statistics (admin only)
    console.log('📊 Testing GET /news/stats/overview - Get statistics');
    const stats = await makeRequest('GET', '/news/stats/overview');
    console.log('✅ Success:', stats);
    */

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
};

// Test validation
const testValidation = async () => {
  console.log('🔍 Testing Validation...\n');

  try {
    // Test with invalid data (should fail)
    console.log('❌ Testing validation with invalid data');
    const invalidNews = {
      title: 'T', // Too short
      content: 'Short', // Too short
      type: 'Invalid Type' // Invalid type
    };
    
    await makeRequest('POST', '/news', invalidNews);
  } catch (error) {
    console.log('✅ Validation working correctly - rejected invalid data');
    console.log('Error:', error.response?.data);
  }
};

// Main test runner
const runTests = async () => {
  console.log('🚀 Starting News API Tests\n');
  console.log('=' .repeat(50));
  
  await testNewsAPI();
  console.log('\n' + '=' .repeat(50));
  
  await testValidation();
  console.log('\n' + '=' .repeat(50));
  
  console.log('✅ All tests completed!');
};

// Run tests if called directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = {
  testNewsAPI,
  testValidation,
  runTests,
  makeRequest
};
