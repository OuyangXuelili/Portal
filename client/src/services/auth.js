import api from './api';

export const authService = {
  // Login user
  login: async (username, password, rememberMe = false) => {
    try {
      const response = await api.post('/auth/login', {
        username,
        password,
        rememberMe
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Đăng nhập thất bại' };
    }
  },

  // Get current user
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Không thể lấy thông tin người dùng' };
    }
  },

  // Logout user
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Even if logout fails on server, we still clear local storage
      console.error('Logout error:', error);
    }
  },

  // Register new user (Admin only)
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Đăng ký thất bại' };
    }
  }
};

export default authService;
