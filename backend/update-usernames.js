const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function updateUsernames() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    // Tìm các user không có username
    const usersWithoutUsername = await User.find({
      $or: [
        { username: { $exists: false } },
        { username: null },
        { username: undefined }
      ]
    });
    
    console.log(`Found ${usersWithoutUsername.length} users without username`);
    
    for (const user of usersWithoutUsername) {
      // Tạo username từ email (phần trước @)
      const usernameFromEmail = user.email.split('@')[0];
      
      // Kiểm tra username có tồn tại chưa
      let username = usernameFromEmail;
      let counter = 1;
      
      while (await User.findOne({ username: username })) {
        username = `${usernameFromEmail}${counter}`;
        counter++;
      }
      
      // Cập nhật username
      await User.findByIdAndUpdate(user._id, { username: username });
      console.log(`Updated user ${user.fullName} with username: ${username}`);
    }
    
    console.log('\nAll users after update:');
    const allUsers = await User.find({});
    allUsers.forEach((user, index) => {
      console.log(`User ${index + 1}:`);
      console.log('  username:', user.username);
      console.log('  fullName:', user.fullName);
      console.log('  email:', user.email);
      console.log('  role:', user.role);
      console.log('  ---');
    });
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

updateUsernames();
