const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '24h' });
};

// @route   POST /auth/login
// @desc    Login user
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password, rememberMe } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: 'Email và mật khẩu là bắt buộc' });
    }

    console.log('Login attempt:', email); // Debug log

    // Find user by email or username
    const user = await User.findOne({
      $or: [
        { email: email.toLowerCase() },
        { username: email }
      ]
    });

    console.log('User found:', user ? user.username : 'None'); // Debug log

    if (!user) {
      return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({ message: 'Tài khoản đã bị vô hiệu hóa' });
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });
    }

    // Generate token
    const token = generateToken(user._id);

    // Return user info and token
    res.json({
      message: 'Đăng nhập thành công',
      token,
      user: {
        id: user._id,
        username: user.username,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        phone: user.phone,
        studentId: user.studentId
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Lỗi server, vui lòng thử lại' });
  }
});

// @route   POST /auth/register
// @desc    Register new user (Public for students only)
// @access  Public
router.post('/register', async (req, res) => {
  try {
    const { username, fullName, email, password, phone, role } = req.body;

    console.log('Register request:', { username, fullName, email, role }); // Debug log

    // Chỉ cho phép đăng ký với role student hoặc không có role (mặc định student)
    if (role && role !== 'student' && role !== 'Sinh Viên') {
      console.log('Role validation failed:', role); // Debug log
      return res.status(403).json({ message: 'Chỉ được phép đăng ký tài khoản sinh viên' });
    }

    // Validate input
    if (!username || !fullName || !email || !password) {
      return res.status(400).json({ message: 'Vui lòng điền đầy đủ thông tin bắt buộc' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [
        { email: email.toLowerCase() },
        { username: username }
      ]
    });

    if (existingUser) {
      return res.status(400).json({ message: 'Email hoặc tên đăng nhập đã tồn tại' });
    }

    // Create new user with student role only (studentId will be auto-generated)
    const newUser = new User({
      username,
      fullName,
      email: email.toLowerCase(),
      password,
      phone,
      role: 'Sinh Viên' // Luôn đặt role là Sinh Viên cho đăng ký công khai
    });

    await newUser.save();
    console.log('User created successfully:', newUser.username, newUser.studentId); // Debug log

    res.status(201).json({
      message: 'Đăng ký tài khoản thành công',
      user: {
        id: newUser._id,
        username: newUser.username,
        fullName: newUser.fullName,
        email: newUser.email,
        studentId: newUser.studentId,
        role: newUser.role
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Lỗi server, vui lòng thử lại' });
  }
});

// @route   POST /auth/admin-register
// @desc    Register new user (Admin only)
// @access  Private
router.post('/admin-register', authenticateToken, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có thể tạo tài khoản' });
    }

    const { username, fullName, email, password, phone, role } = req.body;

    // Validate input
    if (!username || !fullName || !email || !password) {
      return res.status(400).json({ message: 'Vui lòng điền đầy đủ thông tin bắt buộc' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [
        { email: email.toLowerCase() },
        { username: username }
      ]
    });

    if (existingUser) {
      return res.status(400).json({ message: 'Email hoặc tên đăng nhập đã tồn tại' });
    }

    // Create new user
    const newUser = new User({
      username,
      fullName,
      email: email.toLowerCase(),
      password,
      phone,
      role: role || 'Sinh Viên'
    });

    await newUser.save();

    res.status(201).json({
      message: 'Tạo tài khoản thành công',
      user: newUser.toJSON()
    });
  } catch (error) {
    console.error('Admin register error:', error);
    res.status(500).json({ message: 'Lỗi server, vui lòng thử lại' });
  }
});

// @route   GET /auth/me
// @desc    Get current user
// @access  Private
router.get('/me', authenticateToken, async (req, res) => {
  try {
    res.json({
      user: req.user.toJSON()
    });
  } catch (error) {
    console.error('Get me error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   POST /auth/logout
// @desc    Logout user
// @access  Private
router.post('/logout', authenticateToken, (req, res) => {
  // Since we're using stateless JWT, logout is handled on the frontend
  // by removing the token from localStorage
  res.json({ message: 'Đăng xuất thành công' });
});

module.exports = router;
