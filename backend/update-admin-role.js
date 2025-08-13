const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const updateAdminRole = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/university-portal');
    console.log('Connected to MongoDB');

    // Find user with username "admin"
    const adminUser = await User.findOne({ username: 'admin' });
    
    if (!adminUser) {
      console.log('User with username "admin" not found');
      console.log('Creating new admin user...');
      
      // Create admin user if not exists
      const newAdmin = new User({
        username: 'admin',
        fullName: 'Administrator',
        email: 'admin@ptit.edu.vn',
        password: 'admin123',
        role: 'Admin',
        status: 'active'
      });

      await newAdmin.save();
      console.log('Admin user created successfully!');
      console.log('Username: admin');
      console.log('Password: admin123');
      console.log('Role: Admin');
    } else {
      console.log('Found user:', adminUser.username);
      console.log('Current role:', adminUser.role);
      
      // Update role to Admin
      adminUser.role = 'Admin';
      adminUser.status = 'active'; // Make sure it's active
      await adminUser.save();
      
      console.log('✅ Updated user role to Admin successfully!');
      console.log('Username:', adminUser.username);
      console.log('Full Name:', adminUser.fullName);
      console.log('Email:', adminUser.email);
      console.log('Role:', adminUser.role);
      console.log('Status:', adminUser.status);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error updating admin role:', error);
    process.exit(1);
  }
};

updateAdminRole();
