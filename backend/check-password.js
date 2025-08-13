const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

mongoose.connect('mongodb://127.0.0.1:27017/university_portal', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

async function checkPassword() {
  try {
    const admin = await User.findOne({ username: 'admin_sample' });
    if (!admin) {
      console.log('❌ Không tìm thấy admin user');
      return;
    }
    
    console.log('👤 Admin user:', admin.username);
    console.log('🔐 Password hash:', admin.password);
    
    // Test password
    const isMatch1 = await bcrypt.compare('admin123', admin.password);
    const isMatch2 = await bcrypt.compare('123456', admin.password);
    
    console.log('✅ Password "admin123" đúng:', isMatch1);
    console.log('✅ Password "123456" đúng:', isMatch2);
    
    // Tạo password mới nếu cần
    if (!isMatch1) {
      console.log('🔧 Tạo password mới...');
      const newHashedPassword = await bcrypt.hash('admin123', 10);
      await User.findByIdAndUpdate(admin._id, { password: newHashedPassword });
      console.log('✅ Đã cập nhật password thành "admin123"');
    }
    
  } catch (error) {
    console.error('❌ Lỗi:', error);
  } finally {
    mongoose.connection.close();
  }
}

checkPassword();
