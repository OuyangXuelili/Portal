// Create sample news data for testing
const mongoose = require('mongoose');
const News = require('../models/News');
const User = require('../models/User');

// Sample news data
const sampleNews = [
  {
    title: 'Thông báo tuyển sinh đại học năm 2024',
    content: 'Trường Đại học Bách Khoa Hà Nội thông báo kế hoạch tuyển sinh năm 2024. Các ngành hot như Công nghệ thông tin, Điện tử viễn thông, Cơ khí... với chỉ tiêu tuyển sinh cao. Thí sinh cần chuẩn bị hồ sơ đăng ký từ sớm để có cơ hội trúng tuyển.',
    type: 'Tuyển sinh',
    imageUrl: 'https://example.com/tuyen-sinh-2024.jpg',
    isPublished: true
  },
  {
    title: 'Lễ kỷ niệm 65 năm thành lập trường',
    content: 'Nhân dịp kỷ niệm 65 năm ngày thành lập trường (15/10/1956 - 15/10/2021), Ban Giám hiệu tổ chức chuỗi hoạt động ý nghĩa. Chương trình bao gồm: triển lãm ảnh, hội thảo khoa học, gala dinner và nhiều hoạt động văn hóa thể thao hấp dẫn.',
    type: 'Sự kiện',
    imageUrl: 'https://example.com/ky-niem-65-nam.jpg',
    isPublished: true
  },
  {
    title: 'Hội thảo khoa học quốc tế về AI và Machine Learning',
    content: 'Khoa Công nghệ Thông tin phối hợp với các trường đại học hàng đầu tổ chức hội thảo quốc tế về Trí tuệ nhân tạo và Machine Learning. Sự kiện quy tụ nhiều chuyên gia hàng đầu trong nước và quốc tế, chia sẻ những nghiên cứu mới nhất.',
    type: 'Sự kiện',
    imageUrl: 'https://example.com/hoi-thao-ai-ml.jpg',
    isPublished: true
  },
  {
    title: 'Thông báo lịch thi cuối kỳ học kỳ I năm học 2023-2024',
    content: 'Phòng Đào tạo thông báo lịch thi cuối kỳ học kỳ I năm học 2023-2024. Sinh viên cần lưu ý thời gian và địa điểm thi, chuẩn bị đầy đủ giấy tờ tùy thân. Lịch thi chi tiết đã được đăng tải trên website chính thức của nhà trường.',
    type: 'Thông báo',
    imageUrl: 'https://example.com/lich-thi-cuoi-ky.jpg',
    isPublished: true
  },
  {
    title: 'Chương trình học bổng toàn phần cho sinh viên xuất sắc',
    content: 'Nhà trường triển khai chương trình học bổng toàn phần dành cho sinh viên có thành tích xuất sắc trong học tập và nghiên cứu khoa học. Học bổng bao gồm: miễn học phí, hỗ trợ sinh hoạt phí và cơ hội thực tập tại các công ty hàng đầu.',
    type: 'Thông báo',
    imageUrl: 'https://example.com/hoc-bong-toan-phan.jpg',
    isPublished: true
  },
  {
    title: 'Khóa đào tạo kỹ năng mềm cho sinh viên năm cuối',
    content: 'Trung tâm Hỗ trợ Sinh viên tổ chức khóa đào tạo kỹ năng mềm dành cho sinh viên năm cuối. Chương trình bao gồm: kỹ năng giao tiếp, thuyết trình, làm việc nhóm, phỏng vấn xin việc và lập kế hoạch nghề nghiệp.',
    type: 'Tin tức',
    imageUrl: 'https://example.com/dao-tao-ky-nang-mem.jpg',
    isPublished: true
  },
  {
    title: 'Giải thưởng sáng tạo khoa học công nghệ sinh viên',
    content: 'Cuộc thi sáng tạo khoa học công nghệ sinh viên lần thứ 15 chính thức khởi động. Sinh viên có thể đăng ký tham gia với các đề tài nghiên cứu sáng tạo. Giải thưởng tổng trị giá lên đến 100 triệu đồng cùng cơ hội được tài trợ phát triển sản phẩm.',
    type: 'Tin tức',
    imageUrl: 'https://example.com/sang-tao-khcn.jpg',
    isPublished: false // Draft news
  }
];

async function createSampleNews() {
  try {
    console.log('🎯 Creating sample news data...');
    
    // Find admin/teacher user to set as author
    let author = await User.findOne({ role: { $in: ['Admin', 'Giảng Viên'] } });
    
    if (!author) {
      console.log('❌ No admin/teacher user found. Please create an admin user first.');
      return;
    }
    
    console.log(`📝 Using author: ${author.fullName} (${author.role})`);
    
    // Clear existing news (optional)
    const existingCount = await News.countDocuments();
    if (existingCount > 0) {
      console.log(`🗑️ Clearing ${existingCount} existing news...`);
      await News.deleteMany({});
    }
    
    // Create sample news
    const newsToCreate = sampleNews.map(news => ({
      ...news,
      author: author._id
    }));
    
    const createdNews = await News.insertMany(newsToCreate);
    console.log(`✅ Successfully created ${createdNews.length} sample news items`);
    
    // Display summary
    const publishedCount = createdNews.filter(news => news.isPublished).length;
    const draftCount = createdNews.length - publishedCount;
    
    console.log(`📊 Summary:`);
    console.log(`   - Published: ${publishedCount}`);
    console.log(`   - Draft: ${draftCount}`);
    console.log(`   - Total: ${createdNews.length}`);
    
    // Display created news
    console.log('\n📰 Created news:');
    createdNews.forEach((news, index) => {
      console.log(`${index + 1}. ${news.title} (${news.type}) ${news.isPublished ? '✅' : '📝'}`);
    });
    
    return createdNews;
    
  } catch (error) {
    console.error('❌ Error creating sample news:', error.message);
    throw error;
  }
}

// Function to test with real data
async function testWithSampleData() {
  console.log('🚀 Testing News API with sample data');
  console.log('=' .repeat(50));
  
  try {
    // Create sample data
    const createdNews = await createSampleNews();
    
    if (!createdNews || createdNews.length === 0) {
      console.log('❌ No sample data created');
      return;
    }
    
    console.log('\n🧪 Now you can test the API with real data:');
    console.log(`   - GET /api/news (should return ${createdNews.length} items)`);
    console.log(`   - GET /api/news/${createdNews[0]._id} (get first news)`);
    console.log('   - Use Postman collection or test scripts');
    
    // Quick API test
    const { testGetAllNews } = require('./simple-news-test');
    console.log('\n📰 Quick API test:');
    await testGetAllNews();
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

if (require.main === module) {
  // Connect to MongoDB first
  require('dotenv').config();
  
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      console.log('✅ Connected to MongoDB Atlas');
      return testWithSampleData();
    })
    .then(() => {
      console.log('\n✅ Sample data creation completed!');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Error:', error);
      process.exit(1);
    });
}

module.exports = { createSampleNews, sampleNews };
