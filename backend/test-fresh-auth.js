// Test với login mới
const testWithFreshAuth = async () => {
    console.log('🔐 Testing with fresh authentication...');
    
    // Step 1: Login to get fresh token
    try {
        const loginResponse = await fetch('http://localhost:5001/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: 'admin',
                password: 'admin123'
            })
        });
        
        const loginResult = await loginResponse.json();
        console.log('🔐 Login response:', loginResult);
        
        if (!loginResponse.ok) {
            console.error('❌ Login failed:', loginResult.message);
            return;
        }
        
        const token = loginResult.token;
        console.log('✅ Got fresh token:', token.substring(0, 20) + '...');
        
        // Step 2: Test news creation
        const newsData = {
            title: 'Test News Debug',
            content: 'Đây là bài viết test để debug vấn đề validation. Nội dung này đủ dài để vượt qua yêu cầu tối thiểu 20 ký tự.',
            type: 'Tin tức',
            isPublished: true
        };
        
        console.log('📤 Creating news with data:', JSON.stringify(newsData, null, 2));
        
        const newsResponse = await fetch('http://localhost:5001/api/news', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(newsData)
        });
        
        console.log('📥 News creation status:', newsResponse.status);
        const newsResult = await newsResponse.json();
        console.log('📥 News creation response:', JSON.stringify(newsResult, null, 2));
        
        if (newsResponse.ok) {
            console.log('✅ SUCCESS! News created successfully');
        } else {
            console.log('❌ FAILED! News creation failed');
            if (newsResult.errors) {
                console.log('💥 Validation errors:', newsResult.errors);
            }
        }
        
    } catch (error) {
        console.error('💥 Error:', error);
    }
};

testWithFreshAuth();
