// Test frontend tạo bài viết
// Mở Developer Tools (F12) và paste đoạn code này vào Console để test

const testFrontendCreate = async () => {
    console.log('🔍 Test Frontend Create News...');
    
    // Test data giống như trong form
    const newsData = {
        title: 'Test Frontend News',
        content: 'This is test content from frontend to check validation',
        imageUrl: '', // Để trống
        type: 'Tin tức', 
        isPublished: true
    };
    
    console.log('📤 Sending data:', newsData);
    console.log('🔑 Token:', localStorage.getItem('token') ? 'EXISTS' : 'MISSING');
    
    try {
        const response = await fetch('http://localhost:5001/api/news', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(newsData)
        });
        
        const result = await response.json();
        console.log('📥 Response status:', response.status);
        console.log('📥 Response data:', result);
        
        if (response.ok) {
            console.log('✅ SUCCESS!');
        } else {
            console.log('❌ ERROR:', result.message);
        }
        
    } catch (error) {
        console.log('❌ Network Error:', error);
    }
};

// Chạy test
testFrontendCreate();

console.log('📋 Copy và paste đoạn code trên vào Console của browser để test!');
