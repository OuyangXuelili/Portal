const News = require('../models/News');

// Get all news with filtering and pagination
const getAllNews = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      search = '', 
      type = '', 
      isPublished = 'true',
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;
    
    // Build search query
    let query = {};
    
    // Check if this is the /all route (no isPublished filter)
    if (req.route.path === '/all') {
      // For /all route, don't filter by isPublished
      console.log('Route /all - showing all news including drafts');
    } else if (req.user && (req.user.role === 'Admin' || req.user.role === 'Giảng Viên')) {
      // Admin and teachers can see all news
      if (isPublished !== '') {
        query.isPublished = isPublished === 'true';
      }
    } else {
      // Regular users only see published news
      query.isPublished = true;
    }
    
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
    const sortDirection = sortOrder === 'desc' ? -1 : 1;
    const news = await News.find(query)
      .populate('author', 'fullName username email')
      .sort({ [sortBy]: sortDirection })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await News.countDocuments(query);
    
    res.json({
      success: true,
      data: {
        news,
        totalPages: Math.ceil(total / limit),
        currentPage: parseInt(page),
        totalNews: total,
        hasNextPage: page < Math.ceil(total / limit),
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Lỗi server khi lấy danh sách tin tức', 
      error: error.message 
    });
  }
};

// Get news by ID
const getNewsById = async (req, res) => {
  try {
    const news = await News.findById(req.params.id)
      .populate('author', 'fullName username email');
    
    if (!news) {
      return res.status(404).json({ 
        success: false,
        message: 'Không tìm thấy bài viết' 
      });
    }

    // Only allow access to unpublished news for admin/teacher or author
    if (!news.isPublished) {
      if (!req.user || 
          (req.user.role !== 'Admin' && 
           req.user.role !== 'Giảng Viên' && 
           news.author._id.toString() !== req.user._id.toString())) {
        return res.status(403).json({ 
          success: false,
          message: 'Không có quyền truy cập bài viết này' 
        });
      }
    }

    // Increment views for published articles
    if (news.isPublished) {
      await News.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });
      news.views += 1; // Update local object for response
    }
    
    res.json({
      success: true,
      data: news
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Lỗi server khi lấy bài viết', 
      error: error.message 
    });
  }
};

// Create news (admin/teacher only)
const createNews = async (req, res) => {
  try {
    const { title, content, imageUrl, type, isPublished } = req.body;
    
    // Validate required fields
    if (!title || !content) {
      return res.status(400).json({ 
        success: false,
        message: 'Tiêu đề và nội dung là bắt buộc' 
      });
    }

    // Validate title length
    if (title.length < 5 || title.length > 200) {
      return res.status(400).json({ 
        success: false,
        message: 'Tiêu đề phải có độ dài từ 5 đến 200 ký tự' 
      });
    }

    // Validate content length
    if (content.length < 20) {
      return res.status(400).json({ 
        success: false,
        message: 'Nội dung phải có ít nhất 20 ký tự' 
      });
    }

    // Validate type
    const validTypes = [
      'Thông báo', 
      'Tin tức', 
      'Sự kiện', 
      'Tuyển sinh',
      'Tuyển sinh sau đại học',
      'Tuyển sinh khác',
      'Tin tức khoa học công nghệ',
      'Hoạt động khoa học công nghệ',
      'Chương trình - dự án',
      'Trao đổi học bổng',
      'Hoạt động sinh viên',
      'Học bổng',
      'Hỗ trợ sinh viên'
    ];
    if (type && !validTypes.includes(type)) {
      return res.status(400).json({ 
        success: false,
        message: 'Loại tin tức không hợp lệ' 
      });
    }
    
    const news = new News({
      title: title.trim(),
      content: content.trim(),
      imageUrl: imageUrl ? imageUrl.trim() : undefined,
      type: type || 'Tin tức',
      author: req.user._id,
      isPublished: isPublished !== false
    });

    await news.save();
    await news.populate('author', 'fullName username email');

    res.status(201).json({
      success: true,
      message: 'Tạo bài viết thành công',
      data: news
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Lỗi server khi tạo bài viết', 
      error: error.message 
    });
  }
};

// Update news
const updateNews = async (req, res) => {
  try {
    const { title, content, imageUrl, type, isPublished } = req.body;
    
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({ 
        success: false,
        message: 'Không tìm thấy bài viết' 
      });
    }

    // Check permissions: author can edit their own news, admin can edit all
    if (news.author.toString() !== req.user._id.toString() && 
        req.user.role !== 'Admin') {
      return res.status(403).json({ 
        success: false,
        message: 'Không có quyền chỉnh sửa bài viết này' 
      });
    }

    // Validate fields if provided
    if (title !== undefined) {
      if (!title || title.length < 5 || title.length > 200) {
        return res.status(400).json({ 
          success: false,
          message: 'Tiêu đề phải có độ dài từ 5 đến 200 ký tự' 
        });
      }
      news.title = title.trim();
    }

    if (content !== undefined) {
      if (!content || content.length < 20) {
        return res.status(400).json({ 
          success: false,
          message: 'Nội dung phải có ít nhất 20 ký tự' 
        });
      }
      news.content = content.trim();
    }

    if (type !== undefined) {
      const validTypes = [
        'Thông báo', 
        'Tin tức', 
        'Sự kiện', 
        'Tuyển sinh',
        'Tuyển sinh sau đại học',
        'Tuyển sinh khác',
        'Tin tức khoa học công nghệ',
        'Hoạt động khoa học công nghệ',
        'Chương trình - dự án',
        'Trao đổi học bổng',
        'Hoạt động sinh viên',
        'Học bổng',
        'Hỗ trợ sinh viên'
      ];
      if (!validTypes.includes(type)) {
        return res.status(400).json({ 
          success: false,
          message: 'Loại tin tức không hợp lệ' 
        });
      }
      news.type = type;
    }

    if (imageUrl !== undefined) {
      news.imageUrl = imageUrl ? imageUrl.trim() : undefined;
    }

    if (isPublished !== undefined) {
      news.isPublished = isPublished;
    }

    await news.save();
    await news.populate('author', 'fullName username email');

    res.json({
      success: true,
      message: 'Cập nhật bài viết thành công',
      data: news
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Lỗi server khi cập nhật bài viết', 
      error: error.message 
    });
  }
};

// Delete news
const deleteNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({ 
        success: false,
        message: 'Không tìm thấy bài viết' 
      });
    }

    // Check permissions: author can delete their own news, admin can delete all
    if (news.author.toString() !== req.user._id.toString() && 
        req.user.role !== 'Admin') {
      return res.status(403).json({ 
        success: false,
        message: 'Không có quyền xóa bài viết này' 
      });
    }

    await News.findByIdAndDelete(req.params.id);

    res.json({ 
      success: true,
      message: 'Xóa bài viết thành công' 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Lỗi server khi xóa bài viết', 
      error: error.message 
    });
  }
};

// Get news statistics (admin only)
const getNewsStats = async (req, res) => {
  try {
    const totalNews = await News.countDocuments();
    const publishedNews = await News.countDocuments({ isPublished: true });
    const draftNews = totalNews - publishedNews;

    // News by type
    const newsByType = await News.aggregate([
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
          published: {
            $sum: {
              $cond: ['$isPublished', 1, 0]
            }
          }
        }
      }
    ]);

    // News by author (top 10)
    const newsByAuthor = await News.aggregate([
      {
        $group: {
          _id: '$author',
          count: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'author'
        }
      },
      {
        $unwind: '$author'
      },
      {
        $project: {
          authorName: '$author.fullName',
          count: 1
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 10
      }
    ]);

    // Recent news
    const recentNews = await News.find()
      .populate('author', 'fullName username')
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title createdAt isPublished views type');

    // News views statistics
    const totalViews = await News.aggregate([
      {
        $group: {
          _id: null,
          totalViews: { $sum: '$views' }
        }
      }
    ]);

    // Monthly news creation statistics (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyStats = await News.aggregate([
      {
        $match: {
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 },
          published: {
            $sum: {
              $cond: ['$isPublished', 1, 0]
            }
          }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          totalNews,
          publishedNews,
          draftNews,
          totalViews: totalViews[0]?.totalViews || 0
        },
        newsByType,
        newsByAuthor,
        recentNews,
        monthlyStats
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Lỗi server khi lấy thống kê tin tức', 
      error: error.message 
    });
  }
};

// Toggle publish status
const togglePublishStatus = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({ 
        success: false,
        message: 'Không tìm thấy bài viết' 
      });
    }

    // Check permissions
    if (news.author.toString() !== req.user._id.toString() && 
        req.user.role !== 'Admin') {
      return res.status(403).json({ 
        success: false,
        message: 'Không có quyền thay đổi trạng thái bài viết này' 
      });
    }

    news.isPublished = !news.isPublished;
    await news.save();
    await news.populate('author', 'fullName username email');

    res.json({
      success: true,
      message: `${news.isPublished ? 'Đã xuất bản' : 'Đã ẩn'} bài viết thành công`,
      data: news
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Lỗi server khi thay đổi trạng thái bài viết', 
      error: error.message 
    });
  }
};

// Get news by author
const getNewsByAuthor = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const authorId = req.params.authorId;

    // Check if user can view author's news
    if (authorId !== req.user._id.toString() && req.user.role !== 'Admin') {
      return res.status(403).json({ 
        success: false,
        message: 'Không có quyền xem bài viết của tác giả này' 
      });
    }

    const query = { author: authorId };
    
    // Non-admin users can only see published news
    if (req.user.role !== 'Admin' && authorId !== req.user._id.toString()) {
      query.isPublished = true;
    }

    const news = await News.find(query)
      .populate('author', 'fullName username email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await News.countDocuments(query);

    res.json({
      success: true,
      data: {
        news,
        totalPages: Math.ceil(total / limit),
        currentPage: parseInt(page),
        totalNews: total
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Lỗi server khi lấy bài viết của tác giả', 
      error: error.message 
    });
  }
};

module.exports = {
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
  getNewsStats,
  togglePublishStatus,
  getNewsByAuthor
};
