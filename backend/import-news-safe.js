const mongoose = require('mongoose');
const News = require('./models/News');
const User = require('./models/User');
const newsData = require('./sample-news-data.json');

// Thử nhiều connection string khác nhau
const CONNECTION_OPTIONS = [
  'mongodb+srv://anhdung24:anhdung24@cluster0.yp9z4.mongodb.net/universityPortal',
  'mongodb://127.0.0.1:27017/university_portal',
  'mongodb://localhost:27017/university_portal'
];

async function tryConnect() {
  for (let i = 0; i < CONNECTION_OPTIONS.length; i++) {
    try {
      console.log(`🔗 Thử kết nối ${i + 1}: ${CONNECTION_OPTIONS[i]}`);
      await mongoose.connect(CONNECTION_OPTIONS[i], {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        serverSelectionTimeoutMS: 5000 // Timeout 5 giây
      });
      console.log('✅ Kết nối thành công!');
      return true;
    } catch (error) {
      console.log(`❌ Kết nối ${i + 1} thất bại:`, error.message);
      if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
      }
    }
  }
  return false;
}

async function importSampleNews() {
  try {
    console.log('🚀 Bắt đầu import dữ liệu tin tức mẫu...\n');

    // Thử kết nối
    const connected = await tryConnect();
    if (!connected) {
      console.log('\n❌ Không thể kết nối đến database nào. Vui lòng kiểm tra:');
      console.log('1. MongoDB Atlas connection string có đúng không');
      console.log('2. MongoDB local có đang chạy không (chạy "mongod")');
      console.log('3. Network connection có ổn định không');
      return;
    }

    // Tìm một admin user để làm author
    let adminUser = await User.findOne({ role: 'Admin' });
    
    if (!adminUser) {
      console.log('⚠️  Không tìm thấy admin user, tạo admin mẫu...');
      adminUser = new User({
        username: 'admin_sample',
        email: 'admin@university.edu.vn',
        password: '$2b$10$rQzZfzBzXX5.t3hNvJ4uOeKKK8.gHYvqJxN0qLbqf7vJYtJ8J7y.u', // password: admin123
        fullName: 'Admin Sample',
        studentId: 'ADMIN001',
        role: 'Admin'
      });
      await adminUser.save();
      console.log('✅ Đã tạo admin user: admin_sample');
    }

    // Xóa tất cả tin tức cũ (nếu có)
    const deletedCount = await News.deleteMany({});
    console.log(`🗑️  Đã xóa ${deletedCount.deletedCount || 0} tin tức cũ`);

    // Import dữ liệu mới
    const newsWithAuthor = newsData.map(item => ({
      ...item,
      author: adminUser._id,
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random trong 30 ngày qua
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

    // Hiển thị một số bài viết mẫu
    const sampleNews = await News.find().limit(3).populate('author', 'fullName');
    console.log('\n📰 Một số bài viết mẫu:');
    sampleNews.forEach((news, index) => {
      console.log(`   ${index + 1}. ${news.title}`);
      console.log(`      Loại: ${news.type} | Tác giả: ${news.author.fullName}`);
    });

    console.log('\n🎉 Import dữ liệu thành công!');
    console.log('\n🧪 Bạn có thể test API bằng các endpoint sau:');
    console.log('- GET /api/news - Lấy tin tức đã xuất bản');
    console.log('- GET /api/news/all - Lấy tất cả tin tức');
    console.log('- GET /api/news/admin - Lấy tin tức cho admin (cần auth)');
    
  } catch (error) {
    console.error('❌ Lỗi khi import dữ liệu:', error.message);
    console.error('Chi tiết lỗi:', error);
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
  }
}

// Chạy script
importSampleNews();
