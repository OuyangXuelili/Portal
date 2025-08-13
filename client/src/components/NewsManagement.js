import React, { useState, useEffect } from 'react';
import newsService from '../services/newsService';
import uploadService from '../services/uploadService';
import './NewsManagement.css'; // Tạo file CSS riêng cho component này

const NewsManagement = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tất cả');
  const [categoryFilter, setCategoryFilter] = useState('Tất cả');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  // User state
  const [currentUser, setCurrentUser] = useState(null);
  
  // States cho modal
  const [showNewsModal, setShowNewsModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewingNews, setViewingNews] = useState(null);
  const [editingNews, setEditingNews] = useState(null);
  const [modalError, setModalError] = useState('');
  const [modalLoading, setModalLoading] = useState(false);
  const [imageUploading, setImageUploading] = useState(false); // Thêm state cho upload ảnh
  const [newsForm, setNewsForm] = useState({
    title: '',
    content: '',
    category: 'Tin tức',
    isPublished: true,
    image: '',
    author: ''
  });

  // Helper function để format thời gian (copy từ AdminDashboard)
  const formatDateTime = (dateString) => {
    if (!dateString) return 'Chưa có thời gian';
    
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const formattedDate = date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    const formattedTime = date.toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit'
    });
    
    let relative = '';
    if (diffDays === 0) {
      relative = 'Hôm nay';
    } else if (diffDays === 1) {
      relative = 'Hôm qua';
    } else if (diffDays <= 7) {
      relative = `${diffDays} ngày trước`;
    } else if (diffDays <= 30) {
      relative = `${Math.ceil(diffDays / 7)} tuần trước`;
    } else if (diffDays <= 365) {
      relative = `${Math.ceil(diffDays / 30)} tháng trước`;
    } else {
      relative = `${Math.ceil(diffDays / 365)} năm trước`;
    }
    
    return {
      full: `${formattedDate} lúc ${formattedTime}`,
      date: formattedDate,
      time: formattedTime,
      relative: relative
    };
  };

  const loadNews = async () => {
    try {
      setLoading(true);
      
      let response;
      try {
        response = await newsService.getAllNews({ limit: 100 });
      } catch (getAllError) {
        try {
          response = await newsService.getNewsAdmin({ limit: 100 });
        } catch (adminError) {
          response = await newsService.getNews({ limit: 100 });
        }
      }
      
      // Kiểm tra cấu trúc dữ liệu
      let newsData = [];
      if (response.success && response.data && response.data.news) {
        newsData = response.data.news;
      } else if (response.news) {
        newsData = response.news;
      } else if (response.data) {
        newsData = Array.isArray(response.data) ? response.data : [];
      } else if (Array.isArray(response)) {
        newsData = response;
      }
      
      setNews(newsData);
    } catch (error) {
      console.error('Error loading news:', error);
      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Load user data from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setCurrentUser(user);
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
    
    loadNews();
  }, []);

  // Hàm mở modal xem chi tiết
  const handleViewNews = (article) => {
    setViewingNews(article);
    setShowViewModal(true);
  };

  // Hàm mở modal thêm tin tức
  const handleAddNews = () => {
    setEditingNews(null);
    setNewsForm({
      title: '',
      content: '',
      category: 'Tin tức',
      isPublished: true,
      image: '',
      author: currentUser?.fullName || currentUser?.username || ''
    });
    setModalError('');
    setShowNewsModal(true);
  };

  // Hàm mở modal sửa tin tức
  const handleEditNews = (article) => {
    setEditingNews(article);
    setNewsForm({
      title: article.title,
      content: article.content,
      category: article.type || article.category || 'Tin tức',
      isPublished: article.isPublished !== undefined ? article.isPublished : true,
      image: article.imageUrl || '',
      author: typeof article.author === 'object' ? 
        (article.author?.fullName || article.author?.username || '') : 
        (article.author || '')
    });
    setModalError('');
    setShowNewsModal(true);
  };

  // Hàm xử lý upload ảnh
  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Kiểm tra file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setModalError('Chỉ cho phép upload file ảnh (JPEG, PNG, GIF, WebP)');
      return;
    }

    // Kiểm tra file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setModalError('Kích thước file không được vượt quá 5MB');
      return;
    }

    try {
      setImageUploading(true);
      setModalError('');
      
      const response = await uploadService.uploadNewsImage(file);
      
      if (response.success) {
        const imageUrl = `http://localhost:5001${response.data.imageUrl}`;
        setNewsForm(prev => ({ ...prev, image: imageUrl }));
      } else {
        setModalError(response.message || 'Upload ảnh thất bại');
      }
    } catch (error) {
      console.error('Upload error:', error);
      setModalError(error.message || 'Có lỗi khi upload ảnh');
    } finally {
      setImageUploading(false);
    }
  };

  // Hàm xóa ảnh đã upload
  const handleRemoveImage = () => {
    setNewsForm(prev => ({ ...prev, image: '' }));
  };

  const handleSaveNews = async () => {
    if (modalLoading) return;

    try {
      setModalLoading(true);
      setModalError('');

      // Validation
      if (!newsForm.title || !newsForm.content) {
        setModalError('Vui lòng điền đầy đủ tiêu đề và nội dung');
        return;
      }

      // Kiểm tra title và content có thực sự có giá trị không
      if (newsForm.title.trim() === '' || newsForm.content.trim() === '') {
        setModalError('Tiêu đề và nội dung không được để trống');
        return;
      }

      // Kiểm tra độ dài tối thiểu
      if (newsForm.title.trim().length < 5) {
        setModalError('Tiêu đề phải có ít nhất 5 ký tự');
        return;
      }

      if (newsForm.content.trim().length < 20) {
        setModalError('Nội dung phải có ít nhất 20 ký tự');
        return;
      }

      // Chuẩn bị dữ liệu gửi lên server
      const newsData = {
        title: newsForm.title.trim(),
        content: newsForm.content.trim(),
        type: newsForm.category,
        isPublished: newsForm.isPublished
      };

      // Chỉ gửi imageUrl nếu có giá trị
      if (newsForm.image && newsForm.image.trim() !== '') {
        newsData.imageUrl = newsForm.image.trim();
      }

      let response;
      if (editingNews) {
        response = await newsService.updateNews(editingNews._id, newsData);
      } else {
        response = await newsService.createNews(newsData);
      }

      // Kiểm tra response có success không
      if (response && response.success) {
        // Reload data và đóng modal
        await loadNews();
        setShowNewsModal(false);
        setEditingNews(null);
        setNewsForm({
          title: '',
          content: '',
          category: 'Tin tức',
          isPublished: true,
          image: '',
          author: currentUser?.fullName || currentUser?.username || ''
        });
      } else {
        setModalError(response?.message || 'Phản hồi không hợp lệ từ server');
      }
    } catch (error) {
      console.error('Error saving news:', error);
      
      // Xử lý error message chi tiết hơn
      let errorMessage = 'Có lỗi xảy ra khi lưu tin tức';
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setModalError(errorMessage);
    } finally {
      setModalLoading(false);
    }
  };

  // Hàm xóa tin tức
  const handleDeleteNews = async (newsId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa tin tức này?')) {
      try {
        await newsService.deleteNews(newsId);
        loadNews();
        alert('Đã xóa tin tức thành công!');
      } catch (error) {
        alert(error.message || 'Xóa tin tức thất bại!');
      }
    }
  };

  // Hàm toggle trạng thái publish
  const handleTogglePublish = async (newsId, currentStatus) => {
    try {
      await newsService.updateNews(newsId, { isPublished: !currentStatus });
      // Đổi filter về "Tất cả" để có thể thấy tin tức vừa ẩn/hiện
      if (statusFilter !== 'Tất cả') {
        setStatusFilter('Tất cả');
      }
      loadNews();
      alert(currentStatus ? 'Đã ẩn tin tức! (Chuyển về filter "Tất cả" để xem)' : 'Đã xuất bản tin tức!');
    } catch (error) {
      alert('Có lỗi xảy ra khi cập nhật trạng thái!');
    }
  };

  // Filter tin tức
  const filteredNews = news.filter(article => {
    const matchesSearch = article.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.author?.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.author?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (typeof article.author === 'string' && article.author?.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'Tất cả' || 
                         (statusFilter === 'Đã xuất bản' && article.isPublished) ||
                         (statusFilter === 'Bản nháp' && !article.isPublished);
    
    const matchesCategory = categoryFilter === 'Tất cả' || 
                           (article.type === categoryFilter) ||
                           (article.category === categoryFilter);
                           
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Pagination
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentNews = filteredNews.slice(startIndex, endIndex);

  const getAvailableCategories = () => {
    const categories = [...new Set(news.map(article => article.type || article.category).filter(Boolean))];
    return categories.sort();
  };

  return (
    <div className="news-management">
      <div className="section-header">
        <h2>Quản Lý Tin Tức</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-secondary" onClick={loadNews} disabled={loading}>
            🔄 Tải lại
          </button>
          <button className="btn btn-primary" onClick={handleAddNews}>
            ➕ Thêm Tin Tức Mới
          </button>
        </div>
      </div>

      {/* News Statistics */}
      <div className="news-stats">
        <div className="stat-card">
          <div className="stat-icon">📰</div>
          <div className="stat-content">
            <h3>{news.length}</h3>
            <p>Tổng Bài Viết</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>{news.filter(n => n.isPublished).length}</h3>
            <p>Đã Xuất Bản</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <h3>{news.filter(n => !n.isPublished).length}</h3>
            <p>Bản Nháp</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <h3>{news.filter(n => {
              if (!n.createdAt) return false;
              const today = new Date();
              const newsDate = new Date(n.createdAt);
              const todayStr = today.toDateString();
              const newsStr = newsDate.toDateString();
              return todayStr === newsStr;
            }).length}</h3>
            <p>Hôm Nay</p>
          </div>
        </div>
        {categoryFilter !== 'Tất cả' && (
          <div className="stat-card">
            <div className="stat-icon">📂</div>
            <div className="stat-content">
              <h3>{news.filter(n => (n.type === categoryFilter || n.category === categoryFilter)).length}</h3>
              <p>{categoryFilter}</p>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="modern-table-controls">
        <div className="controls-section">
          <div className="filter-group">
            <div className="filter-item">
              <label className="filter-label">Hiển thị</label>
              <select 
                className="modern-select entries-select"
                value={itemsPerPage} 
                onChange={(e) => {
                  setItemsPerPage(parseInt(e.target.value));
                  setCurrentPage(1);
                }}
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
              <span className="filter-suffix">mục</span>
            </div>
            
            <div className="filter-item">
              <label className="filter-label">Trạng thái</label>
              <select 
                className="modern-select status-select"
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="Tất cả">Tất cả</option>
                <option value="Đã xuất bản">Đã xuất bản</option>
                <option value="Bản nháp">Bản nháp</option>
              </select>
            </div>

            <div className="filter-item">
              <label className="filter-label">Danh mục</label>
              <select 
                className="modern-select category-select"
                value={categoryFilter} 
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="Tất cả">Tất cả danh mục</option>
                {getAvailableCategories().map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="search-section">
            <div className="modern-search">
              <input 
                type="text" 
                className="search-input"
                placeholder="Tìm kiếm theo tiêu đề, nội dung, tác giả..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button 
                  className="clear-search"
                  onClick={() => setSearchTerm('')}
                  title="Xóa tìm kiếm"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Đang tải tin tức...</p>
          </div>
        </div>
      ) : (
        <>
          {/* News List */}
          <div className="news-list">
            {currentNews.length > 0 ? (
              currentNews.map((article, index) => (
                <div key={article._id} className="news-item">
                  <div className="news-number">
                    {startIndex + index + 1}
                  </div>
                  <div className="news-content">
                    <div className="news-header">
                      <h4 className="news-title">{article.title}</h4>
                      <div className="news-status">
                        <span className={`status-badge ${article.isPublished ? 'status-published' : 'status-draft'}`}>
                          {article.isPublished ? '✅ Đã xuất bản' : '📝 Bản nháp'}
                        </span>
                      </div>
                    </div>
                    <p className="news-meta">
                      <div className="news-meta-row">
                        <div className="meta-item">
                          <span className="meta-icon">✍️</span>
                          <span>Tác giả: {typeof article.author === 'object' ? (article.author?.fullName || article.author?.username || 'Không rõ') : (article.author || 'Không rõ')}</span>
                        </div>
                        <div className="meta-item">
                          <span className="meta-icon">📂</span>
                          <span>Danh mục: {article.type || article.category || 'Chưa phân loại'}</span>
                        </div>
                      </div>
                      <div className="news-meta-row">
                        <div className="meta-item">
                          <span className="meta-icon">📅</span>
                          <span>{article.createdAt ? formatDateTime(article.createdAt).full : 'Chưa có ngày'}</span>
                          {article.createdAt && (
                            <span className="time-relative">({formatDateTime(article.createdAt).relative})</span>
                          )}
                        </div>
                      </div>
                    </p>
                    <p className="news-excerpt">
                      {article.content?.substring(0, 150)}
                      {article.content?.length > 150 && '...'}
                    </p>
                  </div>
                  <div className="news-actions">
                    <button 
                      className="btn btn-edit" 
                      onClick={() => handleEditNews(article)}
                      title="Chỉnh sửa"
                    >
                      ✏️ Sửa
                    </button>
                    <button 
                      className="btn btn-delete" 
                      onClick={() => handleDeleteNews(article._id)}
                      title="Xóa tin tức"
                    >
                      🗑️ Xóa
                    </button>
                    <button 
                      className={`btn ${article.isPublished ? 'btn-warning' : 'btn-success'}`}
                      onClick={() => handleTogglePublish(article._id, article.isPublished)}
                      title={article.isPublished ? 'Ẩn tin tức' : 'Xuất bản tin tức'}
                    >
                      {article.isPublished ? '👁️‍🗨️ Ẩn' : '🌟 Xuất bản'}
                    </button>
                    <button 
                      className="btn btn-info" 
                      onClick={() => handleViewNews(article)}
                      title="Xem chi tiết"
                    >
                      👁️ Xem
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-data">
                📭 Không có tin tức nào phù hợp với tiêu chí tìm kiếm
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="modern-pagination">
            <div className="pagination-info">
              <span>
                Hiển thị <strong>{startIndex + 1}</strong> đến <strong>{Math.min(endIndex, filteredNews.length)}</strong> 
                của <strong>{filteredNews.length}</strong> tin tức
              </span>
            </div>
            <div className="modern-pagination-controls">
              <button 
                className="modern-pagination-btn modern-pagination-prev" 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                <span className="btn-icon">⬅️</span>
                Trước
              </button>
              <div className="pagination-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    className={`modern-pagination-number ${currentPage === page ? 'active' : ''}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button 
                className="modern-pagination-btn modern-pagination-next" 
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                Sau
                <span className="btn-icon">➡️</span>
              </button>
            </div>
          </div>
        </>
      )}

      {/* News Modal */}
      {showNewsModal && (
        <div className="modern-modal-overlay">
          <div className="modern-modal news-modal">
            <div className="modern-modal-header">
              <div className="modal-title">
                <span className="modal-icon">
                  {editingNews ? '✏️' : '➕'}
                </span>
                <h3>{editingNews ? 'Chỉnh Sửa Tin Tức' : 'Thêm Tin Tức Mới'}</h3>
              </div>
              <button className="modern-close-btn" onClick={() => setShowNewsModal(false)}>
                <span>✕</span>
              </button>
            </div>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              handleSaveNews();
            }}>
              <div className="modern-modal-body">
                {modalError && (
                  <div className="modern-error-message">
                    <span className="error-icon">⚠️</span>
                    <span className="error-text">{modalError}</span>
                  </div>
                )}

                <div className="modern-form-grid">
                  <div className="modern-form-group full-width">
                    <label className="modern-label">
                      <span className="label-icon">📰</span>
                      Tiêu Đề
                      <span className="required">*</span>
                      <small style={{ color: newsForm.title.trim().length < 5 ? '#e74c3c' : '#27ae60', marginLeft: '10px' }}>
                        ({newsForm.title.trim().length}/5 ký tự tối thiểu)
                      </small>
                    </label>
                    <input
                      type="text"
                      className="modern-input"
                      value={newsForm.title}
                      onChange={(e) => setNewsForm({...newsForm, title: e.target.value})}
                      placeholder="Tiêu đề bài viết (ít nhất 5 ký tự)"
                    />
                  </div>
                  
                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">📂</span>
                      Danh Mục
                    </label>
                    <select
                      className="modern-select"
                      value={newsForm.category}
                      onChange={(e) => setNewsForm({...newsForm, category: e.target.value})}
                    >
                      <option value="Thông báo">📢 Thông báo</option>
                      <option value="Tin tức">📰 Tin tức</option>
                      <option value="Sự kiện">🎉 Sự kiện</option>
                      <option value="Tuyển sinh">🎓 Tuyển sinh</option>
                      <option value="Tuyển sinh sau đại học">🎓 Tuyển sinh sau đại học</option>
                      <option value="Tuyển sinh khác">🎓 Tuyển sinh khác</option>
                      <option value="Tin tức khoa học công nghệ">🔬 Tin tức khoa học công nghệ</option>
                      <option value="Hoạt động khoa học công nghệ">⚗️ Hoạt động khoa học công nghệ</option>
                      <option value="Chương trình - dự án">🌐 Chương trình - dự án</option>
                      <option value="Trao đổi học bổng">🌍 Trao đổi học bổng</option>
                      <option value="Hoạt động sinh viên">👥 Hoạt động sinh viên</option>
                      <option value="Học bổng">💰 Học bổng</option>
                      <option value="Hỗ trợ sinh viên">🤝 Hỗ trợ sinh viên</option>
                    </select>
                  </div>

                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">🌐</span>
                      Trạng Thái
                    </label>
                    <select
                      className="modern-select"
                      value={newsForm.isPublished}
                      onChange={(e) => setNewsForm({...newsForm, isPublished: e.target.value === 'true'})}
                    >
                      <option value="true">✅ Xuất bản ngay</option>
                      <option value="false">📝 Lưu bản nháp</option>
                    </select>
                  </div>

                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">✍️</span>
                      Tác Giả
                    </label>
                    <input
                      type="text"
                      className="modern-input"
                      value={newsForm.author}
                      onChange={(e) => setNewsForm({...newsForm, author: e.target.value})}
                      placeholder="Tên tác giả"
                      readOnly
                      style={{ backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}
                      title="Tác giả được tự động xác định từ tài khoản đăng nhập"
                    />
                  </div>

                  <div className="modern-form-group full-width">
                    <label className="modern-label">
                      <span className="label-icon">🖼️</span>
                      Hình Ảnh
                    </label>
                    
                    <div className="image-upload-container">
                      {/* Input upload file */}
                      <div className="upload-input-container">
                        <input
                          type="file"
                          id="imageUpload"
                          accept="image/*"
                          onChange={handleImageUpload}
                          style={{ display: 'none' }}
                          disabled={imageUploading}
                        />
                        <label 
                          htmlFor="imageUpload" 
                          className={`upload-label ${imageUploading ? 'uploading' : ''}`}
                        >
                          {imageUploading ? (
                            <>
                              <span className="upload-icon loading">⏳</span>
                              Đang tải ảnh...
                            </>
                          ) : (
                            <>
                              <span className="upload-icon">📁</span>
                              Chọn ảnh từ máy tính
                            </>
                          )}
                        </label>
                        <small className="upload-hint">
                          Chỉ chấp nhận file: JPG, PNG, GIF, WebP. Tối đa 5MB.
                        </small>
                      </div>

                      {/* Preview ảnh */}
                      {newsForm.image && (
                        <div className="image-preview-container">
                          <div className="image-preview">
                            <img 
                              src={newsForm.image} 
                              alt="Preview" 
                              onError={(e) => {
                                e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDIwMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMTIwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik04MCA0MEg5MFY2MEg4MFY0MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+VGV4dCB4PSIxMDAiIHk9Ijc1IiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzlDQTNBRiI+Lm8u4oCmPC9wPgo8L3N2Zz4K';
                              }}
                            />
                            <button 
                              type="button"
                              className="remove-image-btn"
                              onClick={handleRemoveImage}
                              title="Xóa ảnh"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Fallback: Input URL thủ công */}
                      <div className="url-input-fallback">
                        <label className="url-input-label">
                          Hoặc nhập URL ảnh:
                        </label>
                        <input
                          type="url"
                          className="modern-input"
                          value={newsForm.image}
                          onChange={(e) => setNewsForm({...newsForm, image: e.target.value})}
                          placeholder="https://example.com/image.jpg"
                          disabled={imageUploading}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="modern-form-group full-width">
                    <label className="modern-label">
                      <span className="label-icon">📝</span>
                      Nội Dung
                      <span className="required">*</span>
                      <small style={{ color: newsForm.content.trim().length < 20 ? '#e74c3c' : '#27ae60', marginLeft: '10px' }}>
                        ({newsForm.content.trim().length}/20 ký tự tối thiểu)
                      </small>
                    </label>
                    <textarea
                      className="modern-textarea"
                      rows="6"
                      value={newsForm.content}
                      onChange={(e) => setNewsForm({...newsForm, content: e.target.value})}
                      placeholder="Nội dung chi tiết của bài viết... (ít nhất 20 ký tự)"
                    />
                  </div>
                </div>
              </div>
            
              <div className="modern-modal-footer">
                <button 
                  className="modern-btn modern-btn-secondary" 
                  onClick={() => setShowNewsModal(false)}
                  disabled={modalLoading}
                  type="button"
                >
                  <span className="btn-icon">❌</span>
                  Hủy
                </button>
                <button 
                  className="modern-btn modern-btn-primary" 
                  type="submit"
                  disabled={modalLoading}
                >
                  {modalLoading ? (
                    <>
                      <span className="btn-icon loading">⏳</span>
                      Đang xử lý...
                    </>
                  ) : (
                    <>
                      <span className="btn-icon">{editingNews ? '💾' : '➕'}</span>
                      {editingNews ? 'Cập Nhật' : 'Tạo Tin Tức'}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View News Modal */}
      {showViewModal && viewingNews && (
        <div className="modern-modal-overlay">
          <div className="modern-modal news-modal view-modal">
            <div className="modern-modal-header">
              <div className="modal-title">
                <span className="modal-icon">👁️</span>
                <h3>Chi Tiết Tin Tức</h3>
              </div>
              <button className="modern-close-btn" onClick={() => setShowViewModal(false)}>
                <span>✕</span>
              </button>
            </div>
            
            <div className="modern-modal-body view-modal-body">
              <div className="view-news-header">
                <h2 className="view-news-title">{viewingNews.title}</h2>
                <div className="view-news-meta">
                  <div className="meta-row">
                    <div className="meta-item">
                      <span className="meta-icon">✍️</span>
                      <span>Tác giả: {typeof viewingNews.author === 'object' ? (viewingNews.author?.fullName || viewingNews.author?.username || 'Không rõ') : (viewingNews.author || 'Không rõ')}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">📂</span>
                      <span>Danh mục: {viewingNews.type || viewingNews.category || 'Chưa phân loại'}</span>
                    </div>
                  </div>
                  <div className="meta-row">
                    <div className="meta-item">
                      <span className="meta-icon">📅</span>
                      <span>{viewingNews.createdAt ? formatDateTime(viewingNews.createdAt).full : 'Chưa có ngày'}</span>
                    </div>
                    <div className="meta-item">
                      <span className={`status-badge ${viewingNews.isPublished ? 'status-published' : 'status-draft'}`}>
                        {viewingNews.isPublished ? '✅ Đã xuất bản' : '📝 Bản nháp'}
                      </span>
                    </div>
                  </div>
                  {viewingNews.views !== undefined && (
                    <div className="meta-row">
                      <div className="meta-item">
                        <span className="meta-icon">👁️</span>
                        <span>Lượt xem: {viewingNews.views}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {viewingNews.imageUrl && (
                <div className="view-news-image">
                  <img src={viewingNews.imageUrl} alt={viewingNews.title} onError={(e) => e.target.style.display = 'none'} />
                </div>
              )}
              
              <div className="view-news-content">
                <div className="content-text">
                  {viewingNews.content?.split('\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="modern-modal-footer">
              <button 
                className="modern-btn modern-btn-primary" 
                onClick={() => handleEditNews(viewingNews)}
              >
                <span className="btn-icon">✏️</span>
                Chỉnh Sửa
              </button>
              <button 
                className="modern-btn modern-btn-secondary" 
                onClick={() => setShowViewModal(false)}
              >
                <span className="btn-icon">❌</span>
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsManagement;
