const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { authenticateToken } = require('../middleware/auth');

// Route upload ảnh cho news
router.post('/news-image', 
  authenticateToken, 
  upload.single('image'), 
  (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Không có file nào được upload'
            });
        }

        // Trả về URL của ảnh
        const imageUrl = `/uploads/images/${req.file.filename}`;
        
        res.json({
            success: true,
            message: 'Upload ảnh thành công',
            data: {
                imageUrl: imageUrl,
                originalName: req.file.originalname,
                size: req.file.size,
                filename: req.file.filename
            }
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi upload ảnh'
        });
    }
});

// Route xóa ảnh (optional)
router.delete('/news-image/:filename', authenticateToken, (req, res) => {
    try {
        const filename = req.params.filename;
        const filePath = require('path').join(__dirname, '..', 'uploads', 'images', filename);
        
        if (require('fs').existsSync(filePath)) {
            require('fs').unlinkSync(filePath);
            res.json({
                success: true,
                message: 'Xóa ảnh thành công'
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'File không tồn tại'
            });
        }
    } catch (error) {
        console.error('Delete image error:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi xóa ảnh'
        });
    }
});

module.exports = router;
