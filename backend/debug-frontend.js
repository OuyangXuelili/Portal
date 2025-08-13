const axios = require('axios');

async function debugFrontendCreate() {
    console.log('🔍 Debug tạo bài viết từ frontend...');
    
    try {
        // 1. Login
        console.log('\n1. Đăng nhập...');
        const loginResponse = await axios.post('http://localhost:5001/api/auth/login', {
            username: 'admin',
            password: 'admin123'
        });
        
        const token = loginResponse.data.token;
        console.log('✅ Token:', token.substring(0, 20) + '...');
        
        // 2. Test với dữ liệu giống frontend
        console.log('\n2. Test với dữ liệu giống frontend gửi...');
        
        // Dữ liệu giống như frontend form
        const frontendData = {
            title: 'Cuộc thi Programming Contest 2025',
            content: 'Cuộc thi lập trình thường niên dành cho sinh viên sẽ được tổ chức vào tháng 4/2025. Đây là sân chơi để sinh viên thể hiện kỹ năng lập trình và tư duy logic.',
            imageUrl: '', // Frontend có thể gửi empty string
            type: 'Tin tức', // Frontend gửi category dưới dạng type
            isPublished: true
        };
        
        console.log('📤 Dữ liệu gửi:', JSON.stringify(frontendData, null, 2));
        
        const response = await axios.post('http://localhost:5001/api/news', frontendData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        console.log('✅ Phản hồi thành công:', response.data);
        
    } catch (error) {
        console.log('❌ Lỗi:', error.response?.data || error.message);
        
        if (error.response) {
            console.log('📥 Status:', error.response.status);
            console.log('📥 Headers:', error.response.headers);
            console.log('📥 Data:', error.response.data);
        }
    }
}

debugFrontendCreate();
