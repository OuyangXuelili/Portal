const mongoose = require('mongoose');
const News = require('./models/News');
const User = require('./models/User');
const newsData = require('./sample-news-data.json');

// Kết nối database - sử dụng Atlas như các file khác
const MONGO_URI = 'mongodb+srv://anhdung24:anhdung24@cluster0.yp9z4.mongodb.net/universityPortal';

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

async function importSampleNews() {
  try {
    console.log('🚀 Bắt đầu import dữ liệu tin tức mẫu...');

    // Tìm một admin user để làm author
    let adminUser = await User.findOne({ role: 'admin' });
    
    if (!adminUser) {
      console.log('⚠️  Không tìm thấy admin user, tạo admin mẫu...');
      adminUser = new User({
        username: 'admin_sample',
        email: 'admin@university.edu.vn',
        password: '$2b$10$rQzZfzBzXX5.t3hNvJ4uOeKKK8.gHYvqJxN0qLbqf7vJYtJ8J7y.u', // password: admin123
        fullName: 'Admin Sample',
        studentId: 'ADMIN001',
        role: 'admin'
      });
      await adminUser.save();
      console.log('✅ Đã tạo admin user: admin_sample');
    }

    // Xóa tất cả tin tức cũ (nếu có)
    await News.deleteMany({});
    console.log('🗑️  Đã xóa tất cả tin tức cũ');

    // Import dữ liệu mới
    const newsWithAuthor = newsData.map(item => ({
      ...item,
      author: adminUser._id,
      createdAt: new Date(),
      updatedAt: new Date()
    }));

    const result = await News.insertMany(newsWithAuthor);
    console.log(`✅ Đã import thành công ${result.length} bài tin tức`);

    // Hiển thị thống kê
    const stats = await News.aggregate([
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
    ]);

    console.log('\n📊 Thống kê tin tức theo loại:');
    stats.forEach(stat => {
      console.log(`   ${stat._id}: ${stat.count} bài`);
    });

    const publishedCount = await News.countDocuments({ isPublished: true });
    const totalCount = await News.countDocuments();
    
    console.log(`\n📈 Tổng số bài viết: ${totalCount}`);
    console.log(`📢 Đã xuất bản: ${publishedCount}`);
    console.log(`📝 Bản nháp: ${totalCount - publishedCount}`);

    console.log('\n🎉 Import dữ liệu thành công!');
    console.log('\nBạn có thể test API bằng các endpoint sau:');
    console.log('- GET /api/news - Lấy tin tức đã xuất bản');
    console.log('- GET /api/news/all - Lấy tất cả tin tức');
    console.log('- GET /api/news/admin - Lấy tin tức cho admin (cần auth)');
    
  } catch (error) {
    console.error('❌ Lỗi khi import dữ liệu:', error);
  } finally {
    mongoose.connection.close();
  }
}

// Chạy script
importSampleNews();
