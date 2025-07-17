// Script để tạo tài khoản admin mẫu
const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function createAdminUser() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Kiểm tra xem admin đã tồn tại chưa
    const existingAdmin = await User.findOne({ role: 'Admin' });
    
    if (existingAdmin) {
      console.log('Admin user already exists:', existingAdmin.email);
      return;
    }

    // Tạo tài khoản admin
    const adminUser = new User({
      username: 'admin',
      fullName: 'Administrator',
      email: 'admin@ptit.edu.vn',
      password: 'admin123',
      role: 'Admin',
      phone: '0123456789'
    });

    await adminUser.save();
    console.log('Admin user created successfully!');
    console.log('Email: admin@ptit.edu.vn');
    console.log('Password: admin123');

  } catch (error) {
    console.error('Error creating admin user:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

createAdminUser();
