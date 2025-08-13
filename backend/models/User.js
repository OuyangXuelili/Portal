const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  phone: {
    type: String,
    trim: true
  },
  studentId: {
    type: String,
    trim: true,
    unique: true,
    sparse: true // Allows for null values while maintaining uniqueness for non-null values
  },
  role: {
    type: String,
    enum: ['Admin', 'Giảng Viên', 'Sinh Viên'],
    default: 'Sinh Viên'
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Auto-generate student ID for new students
userSchema.pre('save', async function(next) {
  console.log('Pre-save hook:', this.isNew, this.role, this.studentId); // Debug log
  
  if (this.isNew && this.role === 'Sinh Viên' && !this.studentId) {
    try {
      // Generate random 3-digit number
      const randomNumber = Math.floor(100 + Math.random() * 900);
      let studentId = `PTIT${randomNumber}`;
      
      console.log('Generated studentId:', studentId); // Debug log
      
      // Check if this studentId already exists, if so, generate another
      let existingUser = await this.constructor.findOne({ studentId });
      while (existingUser) {
        const newRandomNumber = Math.floor(100 + Math.random() * 900);
        studentId = `PTIT${newRandomNumber}`;
        existingUser = await this.constructor.findOne({ studentId });
      }
      
      this.studentId = studentId;
      console.log('Final studentId:', this.studentId); // Debug log
    } catch (error) {
      return next(error);
    }
  }
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function() {
  const userObject = this.toObject();
  delete userObject.password;
  return userObject;
};

module.exports = mongoose.model('User', userSchema);
