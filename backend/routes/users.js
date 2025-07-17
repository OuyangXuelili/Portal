const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { authenticateToken, requireAdmin, requireManager } = require('../middleware/auth');

const router = express.Router();

// @route   GET /users
// @desc    Get all users (Admin only)
// @access  Private/Admin
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', role = '' } = req.query;
    
    // Build search query
    let query = {};
    
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { username: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (role) {
      query.role = role;
    }

    // Execute query with pagination
    const users = await User.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await User.countDocuments(query);
    
    res.json({
      users,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      totalUsers: total
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   POST /users
// @desc    Create new user (Admin only)
// @access  Private/Admin
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { username, fullName, email, phone, password, role } = req.body;

    console.log('Create user request:', { username, fullName, email, role }); // Debug log

    // Validation
    if (!username || !fullName || !email || !password || !role) {
      console.log('Validation failed - missing fields');
      return res.status(400).json({ 
        message: 'Vui lòng điền đầy đủ thông tin bắt buộc (username, fullName, email, password, role)' 
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [{ email: email.toLowerCase() }, { username }] 
    });
    
    if (existingUser) {
      console.log('User already exists:', existingUser.email || existingUser.username);
      return res.status(400).json({ 
        message: 'Email hoặc username đã tồn tại' 
      });
    }

    // Create new user - DON'T hash password here because User model pre-save hook will do it
    const newUser = new User({
      username,
      fullName,
      email: email.toLowerCase(),
      phone: phone || '',
      password, // Don't hash here - let the model handle it
      role: role || 'Sinh Viên'
    });

    console.log('Saving new user...');
    await newUser.save();
    console.log('User saved successfully with ID:', newUser._id);

    // Return user without password
    const userResponse = await User.findById(newUser._id).select('-password');
    
    res.status(201).json({
      message: 'Tạo tài khoản thành công',
      user: userResponse
    });
  } catch (error) {
    console.error('Create user error:', error);
    console.error('Error details:', error.message);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// @route   GET /users/:id
// @desc    Get user by ID
// @access  Private/Admin
router.get('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy người dùng' });
    }
    
    res.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   PUT /users/:id
// @desc    Update user
// @access  Private/Admin
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { fullName, email, phone, role, isActive } = req.body;
    
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy người dùng' });
    }

    // Check if email is unique (if being changed)
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        return res.status(400).json({ message: 'Email đã tồn tại' });
      }
    }

    // Update user fields
    if (fullName) user.fullName = fullName;
    if (email) user.email = email.toLowerCase();
    if (phone !== undefined) user.phone = phone;
    if (role) user.role = role;
    if (isActive !== undefined) user.isActive = isActive;

    await user.save();
    
    res.json({
      message: 'Cập nhật thành công',
      user: user.toJSON()
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   PUT /users/:id/role
// @desc    Update user role
// @access  Private/Admin
router.put('/:id/role', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { role } = req.body;
    
    if (!role) {
      return res.status(400).json({ message: 'Vui lòng chọn quyền' });
    }

    const validRoles = ['Admin', 'Giảng Viên', 'Sinh Viên'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({ message: 'Quyền không hợp lệ' });
    }
    
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy người dùng' });
    }

    user.role = role;
    await user.save();
    
    res.json({
      message: 'Cập nhật quyền thành công',
      user: user.toJSON()
    });
  } catch (error) {
    console.error('Update role error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   DELETE /users/:id
// @desc    Delete user
// @access  Private/Admin
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy người dùng' });
    }

    // Prevent admin from deleting themselves
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Không thể xóa tài khoản của chính mình' });
    }

    await User.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Xóa người dùng thành công' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   GET /users/stats/summary
// @desc    Get user statistics
// @access  Private/Admin
router.get('/stats/summary', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ isActive: true });
    const usersByRole = await User.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      totalUsers,
      activeUsers,
      inactiveUsers: totalUsers - activeUsers,
      usersByRole
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   POST /users/:id/reset-password
// @desc    Reset user password (Admin only)
// @access  Private/Admin
router.post('/:id/reset-password', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const userId = req.params.id;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy người dùng' });
    }
    
    // Generate random password
    const newPassword = Math.random().toString(36).slice(-8);
    
    console.log('Resetting password for user:', user.username, 'New password:', newPassword);

    // Set the new password - let the pre-save hook handle hashing
    user.password = newPassword;
    await user.save();

    res.json({
      message: 'Reset mật khẩu thành công',
      newPassword: newPassword
    });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

module.exports = router;
