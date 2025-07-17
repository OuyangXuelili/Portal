const News = require('../models/News');

// Get all news
const getAllNews = async (req, res) => {
  try {
    const news = await News.find()
      .populate('author', 'name email')
      .sort({ createdAt: -1 });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get news by ID
const getNewsById = async (req, res) => {
  try {
    const news = await News.findById(req.params.id)
      .populate('author', 'name email');
    
    if (!news) {
      return res.status(404).json({ message: 'News not found' });
    }
    
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create news (teacher/admin only)
const createNews = async (req, res) => {
  try {
    const { title, content, category } = req.body;
    
    const news = new News({
      title,
      content,
      category,
      author: req.user.userId
    });

    await news.save();
    await news.populate('author', 'name email');

    res.status(201).json({
      message: 'News created successfully',
      news
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update news
const updateNews = async (req, res) => {
  try {
    const { title, content, category } = req.body;
    
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({ message: 'News not found' });
    }

    // Check if user is author or admin
    if (news.author.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    news.title = title || news.title;
    news.content = content || news.content;
    news.category = category || news.category;

    await news.save();
    await news.populate('author', 'name email');

    res.json({
      message: 'News updated successfully',
      news
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete news
const deleteNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({ message: 'News not found' });
    }

    // Check if user is author or admin
    if (news.author.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await News.findByIdAndDelete(req.params.id);

    res.json({ message: 'News deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews
};
