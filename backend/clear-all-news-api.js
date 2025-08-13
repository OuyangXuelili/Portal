const axios = require('axios');

async function clearAllNewsViaAPI() {
    try {
        console.log('🗑️ Xóa tất cả bài viết qua API...');
        
        // 1. Đăng nhập để lấy token
        console.log('1. Đăng nhập admin...');
        const loginResponse = await axios.post('http://localhost:5001/api/auth/login', {
            username: 'admin',
            password: 'admin123'
        });
        
        const token = loginResponse.data.token;
        console.log('✅ Đăng nhập thành công!');
        
        // 2. Lấy tất cả bài viết
        console.log('2. Lấy danh sách tất cả bài viết...');
        const newsResponse = await axios.get('http://localhost:5001/api/news/all', {
            params: { limit: 1000 }
        });
        
        const allNews = newsResponse.data.data.news;
        console.log(`📊 Tìm thấy ${allNews.length} bài viết`);
        
        if (allNews.length === 0) {
            console.log('✅ Không có bài viết nào để xóa!');
            return;
        }
        
        // 3. Xóa từng bài viết
        console.log('3. Đang xóa từng bài viết...');
        let deletedCount = 0;
        let errorCount = 0;
        
        for (const news of allNews) {
            try {
                await axios.delete(`http://localhost:5001/api/news/${news._id}`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                deletedCount++;
                console.log(`   ✅ Xóa: "${news.title}" (${deletedCount}/${allNews.length})`);
            } catch (error) {
                errorCount++;
                console.log(`   ❌ Lỗi xóa: "${news.title}" - ${error.response?.data?.message}`);
            }
        }
        
        console.log(`\n📊 KẾT QUẢ:`);
        console.log(`   ✅ Đã xóa: ${deletedCount} bài viết`);
        console.log(`   ❌ Lỗi: ${errorCount} bài viết`);
        console.log(`   📋 Tổng: ${allNews.length} bài viết`);
        
        // 4. Kiểm tra lại
        console.log('\n4. Kiểm tra lại...');
        const checkResponse = await axios.get('http://localhost:5001/api/news/all');
        console.log(`📊 Số bài viết còn lại: ${checkResponse.data.data.news.length}`);
        
    } catch (error) {
        console.error('❌ Lỗi:', error.response?.data?.message || error.message);
    }
}

console.log('⚠️  CẢNH BÁO: Script này sẽ xóa TẤT CẢ bài viết qua API!');
console.log('💡 Nhấn Ctrl+C để hủy trong 3 giây...');

setTimeout(() => {
    clearAllNewsViaAPI();
}, 3000);
