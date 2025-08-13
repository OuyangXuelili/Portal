const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    trim: true
  },
  type: {
    type: String,
    enum: [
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
    ],
    default: 'Tin tức'
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isPublished: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  },
  commentsCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for better search performance
newsSchema.index({ title: 'text', content: 'text' });
newsSchema.index({ type: 1 });
newsSchema.index({ createdAt: -1 });

module.exports = mongoose.model('News', newsSchema);
