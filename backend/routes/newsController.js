const express = require('express');
const router = express.Router();
const {
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
  getNewsStats,
  togglePublishStatus,
  getNewsByAuthor
} = require('../controllers/newsController');
const { authenticateToken } = require('../middleware/auth');
const { validateCreateNews, validateNewsData } = require('../middleware/newsValidation');

// Middleware to check admin/teacher role
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        success: false,
        message: 'Vui lòng đăng nhập' 
      });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false,
        message: 'Không có quyền thực hiện thao tác này' 
      });
    }
    
    next();
  };
};

// Public routes
router.get('/stats/overview', requireRole(['Admin']), getNewsStats); // Move stats before /:id
router.get('/all', getAllNews); // Get all news including drafts
router.get('/admin', authenticateToken, requireRole(['Admin']), getAllNews); // Admin endpoint
router.get('/', getAllNews); // Get all published news (with optional auth for admin features)
router.get('/:id', getNewsById); // Get single news by ID

// Protected routes - require authentication
router.use(authenticateToken);

// Admin/Teacher only routes
router.post('/', requireRole(['Admin', 'Giảng Viên']), validateCreateNews, createNews);
router.put('/:id', requireRole(['Admin', 'Giảng Viên']), validateNewsData, updateNews);
router.delete('/:id', requireRole(['Admin', 'Giảng Viên']), deleteNews);
router.patch('/:id/toggle-publish', requireRole(['Admin', 'Giảng Viên']), togglePublishStatus);

// Admin only routes
// router.get('/stats/overview', requireRole(['Admin']), getNewsStats); // Moved to top

// User's own news routes
router.get('/author/:authorId', getNewsByAuthor);

module.exports = router;
