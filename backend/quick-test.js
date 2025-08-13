const axios = require('axios');

async function quickTest() {
    console.log('🔍 Kiểm tra nhanh server và API...');
    
    try {
        // 1. Test server health
        console.log('\n1. Test server health...');
        const healthResponse = await axios.get('http://localhost:5001/api/health', {
            timeout: 3000
        });
        console.log('✅ Health check OK:', healthResponse.data);
    } catch (error) {
        console.log('❌ Health check failed:', error.message);
    }
    
    try {
        // 2. Test get all news
        console.log('\n2. Test get all news...');
        const newsResponse = await axios.get('http://localhost:5001/api/news/all', {
            timeout: 3000
        });
        console.log('✅ Get news OK - Count:', newsResponse.data.data?.news?.length || 0);
    } catch (error) {
        console.log('❌ Get news failed:', error.message);
    }
    
    try {
        // 3. Test login
        console.log('\n3. Test login...');
        const loginResponse = await axios.post('http://localhost:5001/api/auth/login', {
            username: 'admin',
            password: 'admin123'
        }, {
            timeout: 3000
        });
        console.log('✅ Login OK');
        
        // 4. Test create simple news
        console.log('\n4. Test create simple news...');
        const simpleNews = {
            title: 'Test Simple News',
            content: 'This is a simple test content',
            type: 'Tin tức',
            isPublished: true
        };
        
        const createResponse = await axios.post('http://localhost:5001/api/news', simpleNews, {
            headers: {
                'Authorization': `Bearer ${loginResponse.data.token}`,
                'Content-Type': 'application/json'
            },
            timeout: 5000
        });
        
        console.log('✅ Create simple news OK:', createResponse.data);
        
    } catch (error) {
        console.log('❌ Login/Create failed:', error.response?.data?.message || error.message);
    }
}

quickTest();
