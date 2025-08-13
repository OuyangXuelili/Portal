import api from './api';

export const uploadService = {
  // Upload ảnh cho news
  uploadNewsImage: async (file) => {
    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await api.post('/upload/news-image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Upload ảnh thất bại' };
    }
  },

  // Xóa ảnh
  deleteImage: async (filename) => {
    try {
      const response = await api.delete(`/upload/news-image/${filename}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Xóa ảnh thất bại' };
    }
  }
};

export default uploadService;
