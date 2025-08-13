const mongoose = require('mongoose');
const News = require('./models/News');

// Kết nối database - sử dụng Atlas
const MONGO_URI = 'mongodb+srv://anhdung24:anhdung24@cluster0.yp9z4.mongodb.net/universityPortal';

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

async function viewNewsData() {
  try {
    console.log('🔍 Xem dữ liệu tin tức...\n');

    const allNews = await News.find()
      .populate('author', 'fullName username')
      .sort({ createdAt: -1 });

    console.log(`📊 Tìm thấy ${allNews.length} bài viết:\n`);

    allNews.forEach((news, index) => {
      const status = news.isPublished ? '🟢 Published' : '🔴 Draft';
      console.log(`${index + 1}. ${status} | ${news.type}`);
      console.log(`   Tiêu đề: ${news.title}`);
      console.log(`   Tác giả: ${news.author?.fullName || 'N/A'}`);
      console.log(`   Lượt xem: ${news.views || 0}`);
      console.log(`   Ngày tạo: ${news.createdAt?.toLocaleDateString('vi-VN') || 'N/A'}`);
      console.log(`   Nội dung: ${news.content.substring(0, 100)}...`);
      console.log('   ---');
    });

  } catch (error) {
    console.error('❌ Lỗi:', error);
  } finally {
    mongoose.connection.close();
  }
}

viewNewsData();
