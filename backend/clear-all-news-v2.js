const mongoose = require('mongoose');
const News = require('./models/News');

async function clearAllNews() {
    try {
        console.log('🗑️ Kết nối MongoDB...');
        
        // Kết nối MongoDB
        await mongoose.connect('mongodb://localhost:27017/university-portal', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        
        console.log('✅ Đã kết nối MongoDB');
        console.log('🗑️ Đang xóa tất cả bài viết...');
        
        const result = await News.deleteMany({});
        
        console.log(`✅ Đã xóa ${result.deletedCount} bài viết thành công!`);
        
        // Kiểm tra lại
        const count = await News.countDocuments();
        console.log(`📊 Số bài viết còn lại: ${count}`);
        
        await mongoose.connection.close();
        console.log('🔌 Đã đóng kết nối MongoDB');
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
