const mongoose = require('mongoose');
require('./config/db');

async function clearAllNews() {
    try {
        console.log('🗑️ Đang xóa tất cả bài viết...');
        
        // Đợi kết nối
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const db = mongoose.connection.db;
        const result = await db.collection('news').deleteMany({});
        
        console.log(`✅ Đã xóa ${result.deletedCount} bài viết thành công!`);
        
        // Kiểm tra lại
        const count = await db.collection('news').countDocuments();
        console.log(`📊 Số bài viết còn lại: ${count}`);
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Lỗi khi xóa bài viết:', error);
        process.exit(1);
    }
}

console.log('⚠️  CẢNH BÁO: Script này sẽ xóa TẤT CẢ bài viết trong database!');
console.log('💡 Nhấn Ctrl+C để hủy trong 3 giây...');

setTimeout(() => {
    clearAllNews();
}, 3000);
