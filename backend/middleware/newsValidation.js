// Validation middleware for news operations
const validateNewsData = (req, res, next) => {
  const { title, content, type, imageUrl } = req.body;
  const errors = [];

  // Validate title
  if (title !== undefined) {
    if (!title || typeof title !== 'string') {
      errors.push('Tiêu đề là bắt buộc và phải là chuỗi ký tự');
    } else if (title.trim().length < 5) {
      errors.push('Tiêu đề phải có ít nhất 5 ký tự');
    } else if (title.trim().length > 200) {
      errors.push('Tiêu đề không được vượt quá 200 ký tự');
    }
  }

  // Validate content
  if (content !== undefined) {
    if (!content || typeof content !== 'string') {
      errors.push('Nội dung là bắt buộc và phải là chuỗi ký tự');
    } else if (content.trim().length < 20) {
      errors.push('Nội dung phải có ít nhất 20 ký tự');
    } else if (content.trim().length > 10000) {
      errors.push('Nội dung không được vượt quá 10,000 ký tự');
    }
  }

  // Validate type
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
      errors.push(`Loại tin tức không hợp lệ. Chỉ chấp nhận: ${validTypes.join(', ')}`);
    }
  }

  // Validate imageUrl
  if (imageUrl !== undefined && imageUrl !== null && imageUrl !== '') {
    if (typeof imageUrl !== 'string') {
      errors.push('URL hình ảnh phải là chuỗi ký tự');
    } else {
      // Cho phép cả URL đầy đủ và đường dẫn tương đối
      const urlPattern = /^(https?:\/\/[^\s]+|\/[^\s]*)$/;
      if (!urlPattern.test(imageUrl.trim())) {
        errors.push('URL hình ảnh không hợp lệ');
      }
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Dữ liệu không hợp lệ',
      errors
    });
  }

  next();
};

// Validation specifically for creating news (stricter requirements)
const validateCreateNews = (req, res, next) => {
  const { title, content } = req.body;
  const errors = [];

  // Title is required for creation
  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    errors.push('Tiêu đề là bắt buộc');
  }

  // Content is required for creation  
  if (!content || typeof content !== 'string' || content.trim().length === 0) {
    errors.push('Nội dung là bắt buộc');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Thiếu thông tin bắt buộc',
      errors
    });
  }

  // Call the general validation
  validateNewsData(req, res, next);
};

module.exports = {
  validateNewsData,
  validateCreateNews
};
