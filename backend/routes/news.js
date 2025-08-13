const express = require('express');
const News = require('../models/News');
const { authenticateToken, requireAdmin, requireManager } = require('../middleware/auth');

const router = express.Router();

// @route   GET /news
// @desc    Get all news
// @access  Public/Private (depends on implementation)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', type = '', sortBy = 'createdAt' } = req.query;
    
    // Build search query
    let query = { isPublished: true };
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (type) {
      query.type = type;
    }

    // Execute query with pagination
    const news = await News.find(query)
      .populate('author', 'fullName username')
      .sort({ [sortBy]: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await News.countDocuments(query);
    
    res.json({
      news,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      totalNews: total
    });
  } catch (error) {
    console.error('Get news error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   GET /news/stats/summary
// @desc    Get news statistics
// @access  Private/Admin
router.get('/stats/summary', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const totalNews = await News.countDocuments();
    const publishedNews = await News.countDocuments({ isPublished: true });
    const newsByType = await News.aggregate([
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 }
        }
      }
    ]);

    const recentNews = await News.find({ isPublished: true })
      .populate('author', 'fullName')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalNews,
      publishedNews,
      draftNews: totalNews - publishedNews,
      newsByType,
      recentNews
    });
  } catch (error) {
    console.error('Get news stats error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   GET /news/all
// @desc    Get all news (including drafts) - for development/admin panel
// @access  Public (temporary solution)
router.get('/all', async (req, res) => {
  try {
    const { page = 1, limit = 100, search = '', type = '' } = req.query;
    
    // Build search query (no isPublished filter)
    let query = {};
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (type) {
      query.type = type;
    }

    // Execute query with pagination
    const news = await News.find(query)
      .populate('author', 'fullName username')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await News.countDocuments(query);
    
    res.json({
      success: true,
      data: {
        news,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
        totalNews: total
      }
    });
  } catch (error) {
    console.error('Get all news error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// @route   GET /news/admin
// @desc    Get all news for admin (including unpublished)
// @access  Private/Admin
router.get('/admin', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', type = '', isPublished = '' } = req.query;
    
    // Build search query
    let query = {};
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (type) {
      query.type = type;
    }

    if (isPublished !== '') {
      query.isPublished = isPublished === 'true';
    }

    // Execute query with pagination
    const news = await News.find(query)
      .populate('author', 'fullName username')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await News.countDocuments(query);
    
    res.json({
      success: true,
      data: {
        news,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
        totalNews: total
      }
    });
  } catch (error) {
    console.error('Get admin news error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// @route   GET /news/:id
// @desc    Get single news article
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const news = await News.findById(req.params.id)
      .populate('author', 'fullName username');
    
    if (!news) {
      return res.status(404).json({ message: 'Không tìm thấy bài viết' });
    }

    // Increment views
    news.views += 1;
    await news.save();
    
    res.json({ news });
  } catch (error) {
    console.error('Get news error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   POST /news
// @desc    Create new news article
// @access  Private/Admin
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { title, content, imageUrl, type, isPublished } = req.body;
    
    // Validate input
    if (!title || !content) {
      return res.status(400).json({ message: 'Tiêu đề và nội dung là bắt buộc' });
    }

    const newNews = new News({
      title,
      content,
      imageUrl,
      type: type || 'Tin tức',
      author: req.user._id,
      isPublished: isPublished !== false
    });

    await newNews.save();
    
    const populatedNews = await News.findById(newNews._id)
      .populate('author', 'fullName username');
    
    res.status(201).json({
      success: true,
      message: 'Tạo bài viết thành công',
      data: populatedNews
    });
  } catch (error) {
    console.error('Create news error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   PUT /news/:id
// @desc    Update news article
// @access  Private/Admin
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { title, content, imageUrl, type, isPublished } = req.body;
    
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({ message: 'Không tìm thấy bài viết' });
    }

    // Update fields
    if (title) news.title = title;
    if (content) news.content = content;
    if (imageUrl !== undefined) news.imageUrl = imageUrl;
    if (type) news.type = type;
    if (isPublished !== undefined) news.isPublished = isPublished;

    await news.save();
    
    const populatedNews = await News.findById(news._id)
      .populate('author', 'fullName username');
    
    res.json({
      success: true,
      message: 'Cập nhật bài viết thành công',
      data: populatedNews
    });
  } catch (error) {
    console.error('Update news error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   DELETE /news/:id
// @desc    Delete news article
// @access  Private/Admin
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({ message: 'Không tìm thấy bài viết' });
    }

    await News.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Xóa bài viết thành công' });
  } catch (error) {
    console.error('Delete news error:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// @route   GET /news/:id
// @desc    Get single news by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const news = await News.findById(req.params.id)
      .populate('author', 'fullName username');
    
    if (!news) {
      return res.status(404).json({ message: 'Không tìm thấy bài viết' });
    }

    // Tăng view count
    await News.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });

    res.json({
      success: true,
      data: news
    });
  } catch (error) {
    console.error('Get news by ID error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'ID bài viết không hợp lệ' });
    }
    res.status(500).json({ message: 'Lỗi server' });
  }
});

module.exports = router;
