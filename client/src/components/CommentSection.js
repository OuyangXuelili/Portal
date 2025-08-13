import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { commentService } from '../services/commentService';
import './CommentSection.css';

const CommentSection = ({ newsId }) => {
  const { user, isAuthenticated } = useAuth();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [editingComment, setEditingComment] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyContent, setReplyContent] = useState('');

  // Fetch comments
  const fetchComments = async (pageNum = 1, reset = false) => {
    try {
      setLoading(true);
      const response = await commentService.getCommentsByNews(newsId, pageNum, 10);
      
      if (response.success) {
        const newComments = response.data.comments;
        setComments(prev => reset ? newComments : [...prev, ...newComments]);
        setHasMore(response.data.pagination.hasNext);
        setPage(pageNum);
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (newsId) {
      fetchComments(1, true);
    }
  }, [newsId]);

  // Submit new comment
  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !isAuthenticated) return;

    try {
      setSubmitting(true);
      const response = await commentService.createComment({
        content: newComment.trim(),
        newsId
      });

      if (response.success) {
        setNewComment('');
        // Reload comments to get the new one
        fetchComments(1, true);
      }
    } catch (error) {
      console.error('Error creating comment:', error);
      alert('Có lỗi xảy ra khi đăng comment');
    } finally {
      setSubmitting(false);
    }
  };

  // Submit reply
  const handleSubmitReply = async (e, parentCommentId) => {
    e.preventDefault();
    if (!replyContent.trim() || !isAuthenticated) return;

    try {
      setSubmitting(true);
      const response = await commentService.createComment({
        content: replyContent.trim(),
        newsId,
        parentCommentId
      });

      if (response.success) {
        setReplyContent('');
        setReplyingTo(null);
        // Reload comments to get the new reply
        fetchComments(1, true);
      }
    } catch (error) {
      console.error('Error creating reply:', error);
      alert('Có lỗi xảy ra khi đăng trả lời');
    } finally {
      setSubmitting(false);
    }
  };

  // Edit comment
  const handleEditComment = async (commentId) => {
    if (!editContent.trim()) return;

    try {
      const response = await commentService.updateComment(commentId, {
        content: editContent.trim()
      });

      if (response.success) {
        setEditingComment(null);
        setEditContent('');
        fetchComments(1, true);
      }
    } catch (error) {
      console.error('Error updating comment:', error);
      alert('Có lỗi xảy ra khi cập nhật comment');
    }
  };

  // Delete comment
  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa comment này?')) return;

    try {
      const response = await commentService.deleteComment(commentId);

      if (response.success) {
        fetchComments(1, true);
      }
    } catch (error) {
      console.error('Error deleting comment:', error);
      alert('Có lỗi xảy ra khi xóa comment');
    }
  };

  // Like/Unlike comment
  const handleToggleLike = async (commentId) => {
    if (!isAuthenticated) {
      alert('Bạn cần đăng nhập để thích comment');
      return;
    }

    try {
      await commentService.toggleLikeComment(commentId);
      fetchComments(1, true);
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Vừa xong';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} giờ trước`;
    } else if (diffInHours < 24 * 7) {
      return `${Math.floor(diffInHours / 24)} ngày trước`;
    } else {
      return date.toLocaleDateString('vi-VN');
    }
  };

  // Get user role color
  const getRoleColor = (role) => {
    switch (role) {
      case 'Admin': return '#dc3545';
      case 'Giảng Viên': return '#28a745';
      case 'Sinh Viên': return '#007bff';
      default: return '#6c757d';
    }
  };

  return (
    <div className="comment-section">
      <h3>Bình luận ({comments.reduce((total, comment) => total + 1 + (comment.replies?.length || 0), 0)})</h3>
      
      {/* Comment Form */}
      {isAuthenticated ? (
        <form onSubmit={handleSubmitComment} className="comment-form">
          <div className="comment-form-header">
            <div className="user-info">
              <span className="user-name">{user?.fullName}</span>
              <span 
                className="user-role" 
                style={{ color: getRoleColor(user?.role) }}
              >
                ({user?.role})
              </span>
            </div>
          </div>
          <div className="comment-input-wrapper">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Viết bình luận của bạn..."
              className="comment-input"
              rows="3"
              maxLength="1000"
            />
            <div className="comment-form-footer">
              <span className="char-count">{newComment.length}/1000</span>
              <button 
                type="submit" 
                disabled={!newComment.trim() || submitting}
                className="submit-btn"
              >
                {submitting ? 'Đang đăng...' : 'Đăng bình luận'}
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="login-prompt">
          <p>Bạn cần <a href="/login">đăng nhập</a> để bình luận</p>
        </div>
      )}

      {/* Comments List */}
      <div className="comments-list">
        {comments.map((comment) => (
          <div key={comment._id} className="comment-item">
            <div className="comment-header">
              <div className="comment-author">
                <span className="author-name">{comment.author?.fullName}</span>
                <span 
                  className="author-role"
                  style={{ color: getRoleColor(comment.author?.role) }}
                >
                  ({comment.author?.role})
                </span>
              </div>
              <div className="comment-meta">
                <span className="comment-date">{formatDate(comment.createdAt)}</span>
                {comment.isEdited && <span className="edited-mark">(đã chỉnh sửa)</span>}
              </div>
            </div>

            <div className="comment-content">
              {editingComment === comment._id ? (
                <div className="edit-form">
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="edit-input"
                    rows="3"
                    maxLength="1000"
                  />
                  <div className="edit-actions">
                    <button 
                      onClick={() => handleEditComment(comment._id)}
                      className="save-btn"
                    >
                      Lưu
                    </button>
                    <button 
                      onClick={() => {
                        setEditingComment(null);
                        setEditContent('');
                      }}
                      className="cancel-btn"
                    >
                      Hủy
                    </button>
                  </div>
                </div>
              ) : (
                <p>{comment.content}</p>
              )}
            </div>

            <div className="comment-actions">
              <button 
                onClick={() => handleToggleLike(comment._id)}
                className={`like-btn ${comment.likes?.some(like => like.user === user?._id) ? 'liked' : ''}`}
                disabled={!isAuthenticated}
              >
                👍 {comment.likesCount || 0}
              </button>
              
              {isAuthenticated && (
                <button 
                  onClick={() => setReplyingTo(replyingTo === comment._id ? null : comment._id)}
                  className="reply-btn"
                >
                  Trả lời
                </button>
              )}

              {isAuthenticated && (user?._id === comment.author?._id || user?.role === 'Admin') && (
                <>
                  <button 
                    onClick={() => {
                      setEditingComment(comment._id);
                      setEditContent(comment.content);
                    }}
                    className="edit-btn"
                  >
                    Sửa
                  </button>
                  <button 
                    onClick={() => handleDeleteComment(comment._id)}
                    className="delete-btn"
                  >
                    Xóa
                  </button>
                </>
              )}
            </div>

            {/* Reply Form */}
            {replyingTo === comment._id && (
              <form 
                onSubmit={(e) => handleSubmitReply(e, comment._id)} 
                className="reply-form"
              >
                <div className="reply-input-wrapper">
                  <textarea
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    placeholder={`Trả lời ${comment.author?.fullName}...`}
                    className="reply-input"
                    rows="2"
                    maxLength="1000"
                  />
                  <div className="reply-form-footer">
                    <button 
                      type="submit" 
                      disabled={!replyContent.trim() || submitting}
                      className="submit-reply-btn"
                    >
                      {submitting ? 'Đang đăng...' : 'Trả lời'}
                    </button>
                    <button 
                      type="button"
                      onClick={() => {
                        setReplyingTo(null);
                        setReplyContent('');
                      }}
                      className="cancel-reply-btn"
                    >
                      Hủy
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Replies */}
            {comment.replies && comment.replies.length > 0 && (
              <div className="replies-section">
                {comment.replies.map((reply) => (
                  <div key={reply._id} className="reply-item">
                    <div className="comment-header">
                      <div className="comment-author">
                        <span className="author-name">{reply.author?.fullName}</span>
                        <span 
                          className="author-role"
                          style={{ color: getRoleColor(reply.author?.role) }}
                        >
                          ({reply.author?.role})
                        </span>
                      </div>
                      <div className="comment-meta">
                        <span className="comment-date">{formatDate(reply.createdAt)}</span>
                        {reply.isEdited && <span className="edited-mark">(đã chỉnh sửa)</span>}
                      </div>
                    </div>

                    <div className="comment-content">
                      <p>{reply.content}</p>
                    </div>

                    <div className="comment-actions">
                      <button 
                        onClick={() => handleToggleLike(reply._id)}
                        className={`like-btn ${reply.likes?.some(like => like.user === user?._id) ? 'liked' : ''}`}
                        disabled={!isAuthenticated}
                      >
                        👍 {reply.likesCount || 0}
                      </button>

                      {isAuthenticated && (user?._id === reply.author?._id || user?.role === 'Admin') && (
                        <button 
                          onClick={() => handleDeleteComment(reply._id)}
                          className="delete-btn"
                        >
                          Xóa
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Load More Button */}
      {hasMore && !loading && (
        <button 
          onClick={() => fetchComments(page + 1)}
          className="load-more-btn"
        >
          Xem thêm bình luận
        </button>
      )}

      {loading && <div className="loading">Đang tải bình luận...</div>}
    </div>
  );
};

export default CommentSection;
