import api from './api';

export const userService = {
  // Get all users (Admin only)
  getUsers: async (params = {}) => {
    try {
      const response = await api.get('/users', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Không thể tải danh sách người dùng' };
    }
  },

  // Get user by ID
  getUserById: async (id) => {
    try {
      const response = await api.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Không thể tải thông tin người dùng' };
    }
  },

  // Update user
  updateUser: async (id, userData) => {
    try {
      const response = await api.put(`/users/${id}`, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Cập nhật người dùng thất bại' };
    }
  },

  // Update user role
  updateUserRole: async (id, role) => {
    try {
      const response = await api.put(`/users/${id}/role`, { role });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Cập nhật quyền thất bại' };
    }
  },

  // Delete user
  deleteUser: async (id) => {
    try {
      const response = await api.delete(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Xóa người dùng thất bại' };
    }
  },

  // Create new user (Admin only)
  createUser: async (userData) => {
    try {
      console.log('UserService - Creating user:', userData);
      const response = await api.post('/users', userData);
      console.log('UserService - User created successfully:', response.data);
      return response.data;
    } catch (error) {
      console.error('UserService - Create user error:', error.response?.data || error.message);
      throw error.response?.data || { message: 'Tạo tài khoản thất bại' };
    }
  },

  // Reset user password (Admin only)
  resetPassword: async (id) => {
    try {
      const response = await api.post(`/users/${id}/reset-password`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Reset mật khẩu thất bại' };
    }
  },

  // Get user statistics
  getUserStats: async () => {
    try {
      const response = await api.get('/users/stats/summary');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Không thể tải thống kê người dùng' };
    }
  }
};

export default userService;
