// Test tạo news với imageUrl từ upload
const testNewsWithImage = async () => {
    console.log('🔍 Testing news creation with uploaded image URL...');
    
    // Login first
    const loginResponse = await fetch('http://localhost:5001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: 'admin',
            password: 'admin123'
        })
    });
    
    const loginResult = await loginResponse.json();
    if (!loginResponse.ok) {
        console.error('❌ Login failed:', loginResult.message);
        return;
    }
    
    const token = loginResult.token;
    console.log('✅ Login successful');
    
    // Test news creation with localhost imageUrl
    const newsData = {
        title: 'Test News With Image URL',
        content: 'Đây là bài viết test với URL ảnh được upload từ localhost. Nội dung này đủ dài để vượt qua validation.',
        type: 'Tin tức',
        imageUrl: 'http://localhost:5001/uploads/images/test-image.jpg',
        isPublished: true
    };
    
    console.log('📤 Creating news with imageUrl:', newsData.imageUrl);
    
    const response = await fetch('http://localhost:5001/api/news', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newsData)
    });
    
    console.log('📥 Response status:', response.status);
    const result = await response.json();
    console.log('📥 Response:', JSON.stringify(result, null, 2));
    
    if (response.ok) {
        console.log('✅ SUCCESS! News created with imageUrl');
    } else {
        console.log('❌ FAILED!');
        if (result.errors) {
            result.errors.forEach(err => console.log(`   - ${err}`));
        }
    }
};

testNewsWithImage();
