import api from './api';

export const newsService = {
  // Get all news (public)
  getNews: async (params = {}) => {
    try {
      const response = await api.get('/news', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Không thể tải tin tức' };
    }
  },

  // Get all news (including drafts) - for development/admin
  getAllNews: async (params = {}) => {
    try {
      const response = await api.get('/news/all', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Không thể tải tin tức' };
    }
  },

  // Get all news for admin
  getNewsAdmin: async (params = {}) => {
    try {
      const response = await api.get('/news/admin', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Không thể tải tin tức' };
    }
  },

  // Get news by ID
  getNewsById: async (id) => {
    try {
      const response = await api.get(`/news/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Không thể tải bài viết' };
    }
  },

  // Create news (Admin only)
  createNews: async (newsData) => {
    try {
      const response = await api.post('/news', newsData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Tạo bài viết thất bại' };
    }
  },

  // Update news (Admin only)
  updateNews: async (id, newsData) => {
    try {
      const response = await api.put(`/news/${id}`, newsData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Cập nhật bài viết thất bại' };
    }
  },

  // Delete news (Admin only)
  deleteNews: async (id) => {
    try {
      const response = await api.delete(`/news/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Xóa bài viết thất bại' };
    }
  },

  // Get news statistics
  getNewsStats: async () => {
    try {
      const response = await api.get('/news/stats/summary');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Không thể tải thống kê tin tức' };
    }
  }
};

export default newsService;
