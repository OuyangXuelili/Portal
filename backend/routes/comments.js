const express = require('express');
const router = express.Router();
const {
  createComment,
  getCommentsByNews,
  updateComment,
  deleteComment,
  toggleLikeComment,
  getCommentById
} = require('../controllers/commentController');
const { authenticateToken } = require('../middleware/auth');

// Routes

// Tạo comment mới
router.post('/', authenticateToken, createComment);

// Lấy danh sách comment của bài viết
router.get('/news/:newsId', getCommentsByNews);

// Lấy thông tin chi tiết comment
router.get('/:commentId', getCommentById);

// Cập nhật comment
router.put('/:commentId', authenticateToken, updateComment);

// Xóa comment
router.delete('/:commentId', authenticateToken, deleteComment);

// Like/Unlike comment
router.post('/:commentId/like', authenticateToken, toggleLikeComment);

module.exports = router;
