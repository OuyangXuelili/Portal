const axios = require('axios');

const simpleNews = [
    {
        title: "Test - Thông báo lịch học",
        content: "Đây là thông báo về lịch học mới trong tuần này.",
        type: "Thông báo",
        isPublished: true
    },
    {
        title: "Test - Sự kiện hội thảo AI",
        content: "Sự kiện hội thảo về trí tuệ nhân tạo sẽ diễn ra vào tuần sau.",
        type: "Sự kiện", 
        isPublished: true
    },
    {
        title: "Test - Tin tức khoa học",
        content: "Tin tức mới nhất về nghiên cứu khoa học tại trường.",
        type: "Tin tức khoa học công nghệ",
        isPublished: true
    }
];

async function importSafeData() {
    console.log('🚀 Import dữ liệu an toàn...');
    
    try {
        // Login
        console.log('1. Đăng nhập...');
        const loginResponse = await axios.post('http://localhost:5001/api/auth/login', {
            username: 'admin',
            password: 'admin123'
        });
        
        const token = loginResponse.data.token;
        console.log('✅ Login thành công');
        
        // Import từng bài
        for (let i = 0; i < simpleNews.length; i++) {
            const news = simpleNews[i];
            console.log(`\n📝 [${i+1}/${simpleNews.length}] ${news.title}`);
            
            try {
                const response = await axios.post('http://localhost:5001/api/news', news, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                
                console.log('✅ Thành công:', response.data.message);
            } catch (error) {
                console.log('❌ Lỗi:', error.response?.data?.message || error.message);
            }
            
            // Delay 1 giây
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
        
        // Kiểm tra kết quả
        console.log('\n📊 Kiểm tra kết quả...');
        const checkResponse = await axios.get('http://localhost:5001/api/news/all');
        console.log(`✅ Tổng bài viết: ${checkResponse.data.data.news.length}`);
        
    } catch (error) {
        console.error('❌ Lỗi:', error.message);
    }
}

importSafeData();
