// Script để tạo mã sinh viên cho các user hiện có
const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function generateStudentIdsForExistingUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Tìm tất cả sinh viên chưa có mã sinh viên
    const studentsWithoutId = await User.find({ 
      role: 'Sinh Viên', 
      $or: [
        { studentId: { $exists: false } },
        { studentId: null },
        { studentId: '' }
      ]
    });

    console.log(`Found ${studentsWithoutId.length} students without student IDs`);

    for (const student of studentsWithoutId) {
      // Generate random 3-digit number
      let randomNumber = Math.floor(100 + Math.random() * 900);
      let studentId = `PTIT${randomNumber}`;
      
      // Check if this studentId already exists
      let existingUser = await User.findOne({ studentId });
      while (existingUser) {
        randomNumber = Math.floor(100 + Math.random() * 900);
        studentId = `PTIT${randomNumber}`;
        existingUser = await User.findOne({ studentId });
      }
      
      // Update the student
      student.studentId = studentId;
      await student.save();
      console.log(`Updated ${student.fullName} with student ID: ${studentId}`);
    }

    console.log('Finished updating student IDs');

  } catch (error) {
    console.error('Error updating student IDs:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

generateStudentIdsForExistingUsers();
