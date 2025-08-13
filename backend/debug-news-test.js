// Debug test - Chạy để xem lỗi cụ thể
const testNewsCreation = async () => {
    console.log('🔍 Testing news creation with detailed logging...');
    
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NmFkZjlmZDcyYmE3OTE5YjMzMDE4MzkiLCJ1c2VybmFtZSI6ImFkbWluIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzM3NDQ3MzI2fQ.nzm3e7rI_bLO0qo6vPJdOOGRJDh5U-NdC7pJsKlbGxI';
    
    // Test data theo form hiện tại
    const testData = {
        title: 'Test Upload Feature',
        content: 'Đây là nội dung test để kiểm tra tính năng upload ảnh mới. Nội dung này đủ dài để vượt qua validation 20 ký tự.',
        type: 'Tin tức',
        isPublished: true
        // Không có imageUrl
    };
    
    console.log('📤 Request data:', JSON.stringify(testData, null, 2));
    
    try {
        const response = await fetch('http://localhost:5001/api/news', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(testData)
        });
        
        console.log('📥 Response status:', response.status);
        console.log('📥 Response statusText:', response.statusText);
        
        const result = await response.json();
        console.log('📥 Response body:', JSON.stringify(result, null, 2));
        
        if (response.ok) {
            console.log('✅ SUCCESS!');
        } else {
            console.log('❌ FAILED!');
            if (result.errors && Array.isArray(result.errors)) {
                console.log('💥 Validation errors:');
                result.errors.forEach((error, index) => {
                    console.log(`   ${index + 1}. ${error}`);
                });
            }
        }
        
    } catch (error) {
        console.error('💥 Network error:', error);
    }
};

testNewsCreation();
