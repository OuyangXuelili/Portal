// HƯỚNG DẪN DEBUG CHO USER
// Copy đoạn code này và paste vào Console của browser để debug

const debugFrontend = async () => {
    console.log('🔍 DEBUG FRONTEND NEWS CREATION');
    console.log('================================');
    
    // 1. Kiểm tra token
    const token = localStorage.getItem('token');
    console.log('📋 Current token exists:', !!token);
    
    if (token) {
        // Decode JWT để xem expiry
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            const expiry = new Date(payload.exp * 1000);
            console.log('📅 Token expires at:', expiry);
            console.log('⏰ Current time:', new Date());
            console.log('⚠️ Token expired:', expiry < new Date());
        } catch (e) {
            console.log('❌ Cannot decode token');
        }
    }
    
    // 2. Test login nếu token hết hạn
    if (!token) {
        console.log('🔐 No token found, testing login...');
        
        const loginResponse = await fetch('http://localhost:5001/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: 'admin',
                password: 'admin123'
            })
        });
        
        const loginResult = await loginResponse.json();
        if (loginResponse.ok) {
            console.log('✅ Fresh login successful');
            localStorage.setItem('token', loginResult.token);
            console.log('💾 New token saved to localStorage');
        } else {
            console.log('❌ Login failed:', loginResult.message);
            return;
        }
    }
    
    // 3. Test news creation với data như form
    const newsData = {
        title: 'Frontend Debug Test',
        content: 'Đây là test từ frontend console để debug vấn đề validation. Nội dung này đủ dài.',
        type: 'Tin tức',
        isPublished: true
    };
    
    console.log('📤 Testing news creation with:', newsData);
    
    try {
        const response = await fetch('http://localhost:5001/api/news', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(newsData)
        });
        
        console.log('📥 Response status:', response.status);
        const result = await response.json();
        console.log('📥 Response data:', result);
        
        if (response.ok) {
            console.log('✅ SUCCESS! Frontend test passed');
        } else {
            console.log('❌ FAILED! Validation errors:');
            if (result.errors) {
                result.errors.forEach((err, i) => console.log(`   ${i+1}. ${err}`));
            }
        }
        
    } catch (error) {
        console.error('💥 Network error:', error);
    }
    
    console.log('\n🎯 CONCLUSION:');
    console.log('- If this test passes, the issue is in your form data');
    console.log('- If this test fails, check the console errors above');
    console.log('- Make sure to refresh the page after running this test');
};

// Auto run
debugFrontend();

console.log('=====================================');
console.log('🚀 FRONTEND DEBUG SCRIPT LOADED');
console.log('=====================================');
