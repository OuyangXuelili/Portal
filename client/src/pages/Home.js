import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import newsService from '../services/newsService';
import './Home.css';

const Home = () => {
  const { user } = useAuth();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      setLoading(true);
      const data = await newsService.getNews({ limit: 6 });
      setNews(data.news || []);
    } catch (error) {
      setError('Không thể tải tin tức');
      console.error('Error loading news:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="home-page">
      <div className="welcome-section">
        <div className="welcome-card">
          <h1 className="welcome-title">
            Chào mừng, {user?.fullName}!
          </h1>
          <p className="welcome-subtitle">
            Vai trò: <span className="user-role-badge">{user?.role}</span>
          </p>
          <div className="welcome-stats">
            <div className="stat-item">
              <span className="stat-icon">📚</span>
              <span className="stat-label">Cổng thông tin</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">🎓</span>
              <span className="stat-label">Học viện PTIT</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">📧</span>
              <span className="stat-label">{user?.email}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="news-section">
        <div className="section-header">
          <h2 className="section-title">Bản Tin Mới</h2>
          <p className="section-subtitle">Cập nhật liên tục các thông tin trong ngày</p>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Đang tải tin tức...</p>
          </div>
        ) : error ? (
          <div className="error-container">
            <p className="error-message">{error}</p>
            <button className="retry-btn" onClick={loadNews}>
              Thử lại
            </button>
          </div>
        ) : (
          <div className="news-grid">
            {news.length > 0 ? (
              news.map((article) => (
                <article key={article._id} className="news-card">
                  {article.imageUrl && (
                    <div className="news-image">
                      <img 
                        src={article.imageUrl} 
                        alt={article.title}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  <div className="news-content">
                    <div className="news-meta">
                      <span className="news-type">{article.type}</span>
                      <span className="news-date">{formatDate(article.createdAt)}</span>
                    </div>
                    <h3 className="news-title">{article.title}</h3>
                    <p className="news-excerpt">
                      {article.content.length > 150 
                        ? `${article.content.substring(0, 150)}...`
                        : article.content
                      }
                    </p>
                    <div className="news-footer">
                      <span className="news-author">
                        Bởi: {article.author?.fullName || 'Admin'}
                      </span>
                      <span className="news-views">
                        👁️ {article.views || 0} lượt xem
                      </span>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="no-news">
                <p>Chưa có tin tức nào được đăng.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
