const Comment = require('../models/Comment');
const News = require('../models/News');
const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/responseFormatter');

// Tạo comment mới
const createComment = async (req, res) => {
  try {
    const { content, newsId, parentCommentId } = req.body;
    const userId = req.user.id;

    // Kiểm tra bài viết có tồn tại
    const news = await News.findById(newsId);
    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'Bài viết không tồn tại'
      });
    }

    // Nếu là reply, kiểm tra comment cha có tồn tại
    let parentComment = null;
    if (parentCommentId) {
      parentComment = await Comment.findById(parentCommentId);
      if (!parentComment || parentComment.news.toString() !== newsId) {
        return res.status(404).json({
          success: false,
          message: 'Comment cha không tồn tại hoặc không thuộc bài viết này'
        });
      }
    }

    // Tạo comment
    const comment = new Comment({
      content,
      author: userId,
      news: newsId,
      parentComment: parentCommentId || null
    });

    await comment.save();

    // Populate thông tin author
    await comment.populate('author', 'username fullName role');

    // Cập nhật số lượng comment cho bài viết
    if (!parentCommentId) {
      await News.findByIdAndUpdate(newsId, {
        $inc: { commentsCount: 1 }
      });
    } else {
      // Nếu là reply, thêm vào danh sách replies của comment cha
      await Comment.findByIdAndUpdate(parentCommentId, {
        $push: { replies: comment._id }
      });
    }

    res.status(201).json({
      success: true,
      message: 'Tạo comment thành công',
      data: comment
    });
  } catch (error) {
    console.error('Error creating comment:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi tạo comment'
    });
  }
};

// Lấy danh sách comment của bài viết
const getCommentsByNews = async (req, res) => {
  try {
    const { newsId } = req.params;
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    // Kiểm tra bài viết có tồn tại
    const news = await News.findById(newsId);
    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'Bài viết không tồn tại'
      });
    }

    const skip = (page - 1) * limit;
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Lấy các comment gốc (không phải reply)
    const comments = await Comment.find({
      news: newsId,
      parentComment: null,
      isDeleted: false
    })
    .populate('author', 'username fullName role')
    .populate({
      path: 'replies',
      populate: {
        path: 'author',
        select: 'username fullName role'
      },
      match: { isDeleted: false },
      options: { sort: { createdAt: 1 } }
    })
    .sort(sort)
    .skip(skip)
    .limit(parseInt(limit));

    const totalComments = await Comment.countDocuments({
      news: newsId,
      parentComment: null,
      isDeleted: false
    });

    res.json({
      success: true,
      message: 'Lấy danh sách comment thành công',
      data: {
        comments,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(totalComments / limit),
          totalComments,
          hasNext: page * limit < totalComments,
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Error getting comments:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi lấy danh sách comment'
    });
  }
};

// Cập nhật comment
const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { content } = req.body;
    const userId = req.user.id;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment không tồn tại'
      });
    }

    // Kiểm tra quyền sửa comment (chỉ tác giả mới được sửa)
    if (comment.author.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền sửa comment này'
      });
    }

    // Cập nhật comment
    comment.content = content;
    comment.isEdited = true;
    comment.editedAt = new Date();
    await comment.save();

    await comment.populate('author', 'username fullName role');

    res.json({
      success: true,
      message: 'Cập nhật comment thành công',
      data: comment
    });
  } catch (error) {
    console.error('Error updating comment:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi cập nhật comment'
    });
  }
};

// Xóa comment
const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user.id;
    const userRole = req.user.role;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json(errorResponse('Comment không tồn tại'));
    }

    // Kiểm tra quyền xóa comment (tác giả hoặc admin)
    if (comment.author.toString() !== userId && userRole !== 'Admin') {
      return res.status(403).json(errorResponse('Bạn không có quyền xóa comment này'));
    }

    // Soft delete
    comment.isDeleted = true;
    await comment.save();

    // Nếu là comment gốc, giảm số lượng comment của bài viết
    if (!comment.parentComment) {
      await News.findByIdAndUpdate(comment.news, {
        $inc: { commentsCount: -1 }
      });
    }

    res.json(successResponse(null, 'Xóa comment thành công'));
  } catch (error) {
    console.error('Error deleting comment:', error);
    res.status(500).json(errorResponse('Lỗi server khi xóa comment'));
  }
};

// Like/Unlike comment
const toggleLikeComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user.id;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json(errorResponse('Comment không tồn tại'));
    }

    // Kiểm tra user đã like comment chưa
    const existingLikeIndex = comment.likes.findIndex(like => like.user.toString() === userId);

    if (existingLikeIndex > -1) {
      // Đã like, bỏ like
      comment.likes.splice(existingLikeIndex, 1);
    } else {
      // Chưa like, thêm like
      comment.likes.push({ user: userId });
    }

    await comment.save();

    res.json(successResponse({
      isLiked: existingLikeIndex === -1,
      likesCount: comment.likes.length
    }, 'Cập nhật like thành công'));
  } catch (error) {
    console.error('Error toggling like comment:', error);
    res.status(500).json(errorResponse('Lỗi server khi cập nhật like'));
  }
};

// Lấy thông tin chi tiết comment
const getCommentById = async (req, res) => {
  try {
    const { commentId } = req.params;

    const comment = await Comment.findById(commentId)
      .populate('author', 'username fullName role')
      .populate('news', 'title')
      .populate({
        path: 'replies',
        populate: {
          path: 'author',
          select: 'username fullName role'
        },
        match: { isDeleted: false }
      });

    if (!comment || comment.isDeleted) {
      return res.status(404).json(errorResponse('Comment không tồn tại'));
    }

    res.json(successResponse(comment, 'Lấy thông tin comment thành công'));
  } catch (error) {
    console.error('Error getting comment:', error);
    res.status(500).json(errorResponse('Lỗi server khi lấy thông tin comment'));
  }
};

module.exports = {
  createComment,
  getCommentsByNews,
  updateComment,
  deleteComment,
  toggleLikeComment,
  getCommentById
};
