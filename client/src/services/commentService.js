import { API_BASE_URL } from '../config/api';

class CommentService {
  async createComment(commentData) {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_BASE_URL}/api/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(commentData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create comment');
    }

    return response.json();
  }

  async getCommentsByNews(newsId, page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc') {
    const queryParams = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      sortBy,
      sortOrder
    });

    const response = await fetch(`${API_BASE_URL}/api/comments/news/${newsId}?${queryParams}`);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to fetch comments');
    }

    return response.json();
  }

  async getCommentById(commentId) {
    const response = await fetch(`${API_BASE_URL}/api/comments/${commentId}`);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to fetch comment');
    }

    return response.json();
  }

  async updateComment(commentId, updateData) {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_BASE_URL}/api/comments/${commentId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(updateData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update comment');
    }

    return response.json();
  }

  async deleteComment(commentId) {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_BASE_URL}/api/comments/${commentId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to delete comment');
    }

    return response.json();
  }

  async toggleLikeComment(commentId) {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_BASE_URL}/api/comments/${commentId}/like`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to toggle like');
    }

    return response.json();
  }
}

export const commentService = new CommentService();
