const mongoose = require('mongoose');
const User = require('./models/User');

// Kết nối database
mongoose.connect('mongodb://127.0.0.1:27017/university_portal', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

async function checkAdminUsers() {
  try {
    console.log('🔍 Kiểm tra admin users trong database...\n');

    const allUsers = await User.find().select('username email role fullName studentId');
    console.log('📊 Tất cả users:');
    allUsers.forEach(user => {
      console.log(`  - ${user.username} (${user.email}) - Role: ${user.role} - ID: ${user._id}`);
    });

    const adminUsers = await User.find({ role: 'Admin' });
    console.log(`\n👑 Tìm thấy ${adminUsers.length} admin users:`);
    
    if (adminUsers.length > 0) {
      adminUsers.forEach(admin => {
        console.log(`  - Username: ${admin.username}`);
        console.log(`  - Email: ${admin.email}`);
        console.log(`  - Full Name: ${admin.fullName}`);
        console.log(`  - Student ID: ${admin.studentId}`);
        console.log(`  - ID: ${admin._id}`);
        console.log(`  - Status: ${admin.status}`);
        console.log(`  - Is Active: ${admin.isActive}`);
        console.log('    ---');
      });
      
      console.log('\n✅ Bạn có thể đăng nhập bằng:');
      adminUsers.forEach(admin => {
        console.log(`  Username: ${admin.username} / Password: admin123`);
      });
    } else {
      console.log('⚠️  Không có admin user nào!');
    }

  } catch (error) {
    console.error('❌ Lỗi:', error);
  } finally {
    mongoose.connection.close();
  }
}

checkAdminUsers();
