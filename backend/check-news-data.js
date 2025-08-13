const mongoose = require('mongoose');
const News = require('./models/News');

async function checkNewsData() {
  try {
    await mongoose.connect('mongodb+srv://anhdung24:anhdung24@cluster0.yp9z4.mongodb.net/universityPortal');
    console.log('✅ Đã kết nối MongoDB');
    
    // Lấy tất cả tin tức
    const allNews = await News.find({}).select('title isPublished createdAt').sort({ createdAt: -1 });
    
    console.log('\n📊 === THỐNG KÊ TIN TỨC ===');
    console.log('📰 Tổng tin tức:', allNews.length);
    console.log('✅ Đã xuất bản:', allNews.filter(n => n.isPublished).length);
    console.log('📝 Bản nháp:', allNews.filter(n => !n.isPublished).length);
    
    console.log('\n📋 === CHI TIẾT TỪNG BÀI VIẾT ===');
    allNews.forEach((news, index) => {
      const status = news.isPublished ? '✅ XUẤT BẢN' : '📝 BẢN NHÁP';
      const dateStr = news.createdAt ? news.createdAt.toLocaleString('vi-VN') : 'Không có ngày';
      console.log(`${index + 1}. [${status}] ${news.title} (${dateStr})`);
    });
    
    // Kiểm tra cụ thể bài 'Hội thảo Xu hướng công nghệ AI trong giáo dục'
    const aiNews = await News.findOne({ title: { $regex: 'Hội thảo.*AI.*giáo dục', $options: 'i' } });
    if (aiNews) {
      console.log('\n🔍 === KIỂM TRA BÀI VIẾT AI ===');
      console.log('Tiêu đề:', aiNews.title);
      console.log('isPublished:', aiNews.isPublished);
      console.log('Ngày tạo:', aiNews.createdAt);
      console.log('Ngày cập nhật:', aiNews.updatedAt);
    }
    
    // Test API response format
    console.log('\n🔍 === TEST API RESPONSE ===');
    const apiResponse = await News.find({}).populate('author', 'fullName username').sort({ createdAt: -1 });
    console.log('API sẽ trả về', apiResponse.length, 'tin tức');
    console.log('Trong đó có', apiResponse.filter(n => !n.isPublished).length, 'bản nháp');
    
    if (apiResponse.length > 0) {
      console.log('\nMẫu tin tức đầu tiên:');
      console.log('- Title:', apiResponse[0].title);
      console.log('- isPublished:', apiResponse[0].isPublished);
      console.log('- Author:', apiResponse[0].author);
    }
    
    await mongoose.disconnect();
    console.log('\n✅ Đã ngắt kết nối MongoDB');
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
  }
}

checkNewsData();
