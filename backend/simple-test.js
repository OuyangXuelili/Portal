const axios = require('axios');

async function simpleTest() {
    console.log('🔍 Test đơn giản...');
    
    try {
        // Test health
        const health = await axios.get('http://localhost:5001/api/health', { timeout: 3000 });
        console.log('✅ Health OK');
        
        // Test login
        const login = await axios.post('http://localhost:5001/api/auth/login', {
            username: 'admin',
            password: 'admin123'
        }, { timeout: 3000 });
        
        console.log('✅ Login OK');
        const token = login.data.token;
        
        // Test create một bài đơn giản
        const newsData = {
            title: 'Test Manual Create',
            content: 'Test content for manual create',
            type: 'Tin tức',
            isPublished: true
        };
        
        console.log('📤 Creating news:', newsData);
        
        const response = await axios.post('http://localhost:5001/api/news', newsData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            timeout: 5000
        });
        
        console.log('✅ Create successful:', response.data);
        
    } catch (error) {
        console.log('❌ Error:', error.response?.data || error.message);
        
        if (error.response) {
            console.log('Status:', error.response.status);
            console.log('Data:', JSON.stringify(error.response.data, null, 2));
        }
    }
}

simpleTest();
