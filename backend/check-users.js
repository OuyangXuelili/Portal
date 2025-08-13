const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function checkUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    const users = await User.find({}).limit(5);
    console.log('Total users found:', users.length);
    console.log('\nSample users:');
    users.forEach((user, index) => {
      console.log(`User ${index + 1}:`);
      console.log('  _id:', user._id);
      console.log('  username:', user.username);
      console.log('  fullName:', user.fullName);
      console.log('  email:', user.email);
      console.log('  role:', user.role);
      console.log('  status:', user.status);
      console.log('  createdAt:', user.createdAt);
      console.log('  ---');
    });
  } catch (error) {
    console.error('Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

checkUsers();
