import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CommentSection from '../components/CommentSection';
import PtitFooter from '../components/PtitFooter';
import PtitHeader from '../components/PtitHeader';
import TopBar from '../components/TopBar';
import { newsService } from '../services/newsService';
import './NewsDetailPage.css';

const NewsDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [news, setNews] = useState(null);
  const [relatedNews, setRelatedNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper function to get full image URL
  const getImageUrl = (imageUrl) => {
    if (!imageUrl) {
      return "/images/trangchu.png";
    }
    
    if (imageUrl.startsWith('http://localhost:5001/')) {
      return imageUrl.replace('http://localhost:5001', '');
    }
    
    if (imageUrl.startsWith('http')) {
      return imageUrl;
    }
    
    if (imageUrl.startsWith('/uploads')) {
      return imageUrl;
    }
    
    if (!imageUrl.startsWith('/')) {
      return `/uploads/images/${imageUrl}`;
    }
    
    return imageUrl;
  };

  // Fetch news detail
  useEffect(() => {
    // Scroll to top when component mounts or ID changes
    window.scrollTo(0, 0);
    
    const fetchNewsDetail = async () => {
      try {
        setLoading(true);
        console.log('📖 Fetching news detail for ID:', id);
        
        // Fetch main news detail
        const response = await newsService.getNewsById(id);
        console.log('📄 News detail response:', response);
        
        if (response.data) {
          setNews(response.data);
          
          // Fetch related news
          try {
            const relatedResponse = await newsService.getNews({ 
              limit: 3, 
              status: 'published',
              sort: '-publishedDate'
            });
            
            if (relatedResponse.data && relatedResponse.data.news) {
              // Filter out current news from related news
              const filtered = relatedResponse.data.news.filter(item => item._id !== id);
              setRelatedNews(filtered.slice(0, 3));
            }
          } catch (relatedError) {
            console.log('⚠️ Could not fetch related news:', relatedError);
          }
        } else {
          setError('Không tìm thấy bài viết');
        }
      } catch (error) {
        console.error('❌ Error fetching news detail:', error);
        setError('Có lỗi xảy ra khi tải bài viết');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchNewsDetail();
    }
  }, [id]);

  // Handle related news click
  const handleRelatedNewsClick = (newsId) => {
    // Scroll to top before navigating
    window.scrollTo(0, 0);
    navigate(`/tin-tuc/${newsId}`);
  };

  // Loading state
  if (loading) {
    return (
      <div className="news-detail">
        <TopBar />
        <PtitHeader />
        
        <div className="container" style={{ padding: '2rem 0', textAlign: 'center' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '400px',
            fontSize: '1.2rem',
            color: '#666'
          }}>
            Đang tải bài viết...
          </div>
        </div>
        
        <PtitFooter />
      </div>
    );
  }

  // Error state
  if (error || !news) {
    return (
      <div className="news-detail">
        <TopBar />
        <PtitHeader />
        
        <div className="container" style={{ padding: '2rem 0', textAlign: 'center' }}>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column',
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '400px',
            color: '#666'
          }}>
            <h2>{error || 'Không tìm thấy bài viết'}</h2>
            <button 
              onClick={() => navigate('/')}
              style={{
                marginTop: '1rem',
                padding: '0.5rem 1rem',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Quay về trang chủ
            </button>
          </div>
        </div>
        
        <PtitFooter />
      </div>
    );
  }

  return (
    <div className="news-detail">
      <TopBar />
      <PtitHeader />
      
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <span onClick={() => navigate('/')} style={{ cursor: 'pointer', color: '#007bff' }}>
            Trang chủ
          </span>
          <span> &gt; </span>
          <span onClick={() => navigate('/')} style={{ cursor: 'pointer', color: '#007bff' }}>
            Tin tức
          </span>
          <span> &gt; </span>
          <span style={{ color: '#666' }}>
            {news.title}
          </span>
        </nav>

        {/* Main Content */}
        <div className="news-detail-wrapper">
          {/* Article Header */}
          <div className="news-detail-content">
            <header className="article-header">
              <div className="category-badge">
                {news.type || 'Tin tức'}
              </div>
              
              <h1 className="article-title">
                {news.title}
              </h1>
              
              <div className="article-meta">
                <span className="publish-date">
                  📅 {news.publishedDate ? 
                    new Date(news.publishedDate).toLocaleDateString('vi-VN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    }) :
                    new Date(news.createdAt).toLocaleDateString('vi-VN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })
                  }
                </span>
                
                {news.author && (
                  <span className="author">
                    👤 {news.author.username || news.author.fullName || 'Admin'}
                  </span>
                )}
              </div>
            </header>

            {/* Featured Image - Full Width */}
            {news.imageUrl && (
              <div className="featured-image">
                <img 
                  src={getImageUrl(news.imageUrl)}
                  alt={news.title}
                  onError={(e) => {
                    e.target.src = "/images/trangchu.png";
                  }}
                />
              </div>
            )}

            {/* Article Content */}
            <div className="article-content">
              <div 
                dangerouslySetInnerHTML={{ __html: news.content }}
              />
            </div>

            {/* Comment Section */}
            <CommentSection newsId={news._id} />
          </div>
        </div>

        {/* Related Articles */}
        {relatedNews.length > 0 && (
          <section className="related-news">
            <h3>Tin tức liên quan</h3>
            <div className="related-news-grid">
              {relatedNews.map((relatedItem) => (
                <article 
                  key={relatedItem._id} 
                  className="related-news-card"
                  onClick={() => handleRelatedNewsClick(relatedItem._id)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="related-news-image">
                    <img 
                      src={getImageUrl(relatedItem.imageUrl)}
                      alt={relatedItem.title}
                      onError={(e) => {
                        e.target.src = "/images/trangchu.png";
                      }}
                    />
                  </div>
                  <div className="related-news-content">
                    <div className="related-news-date">
                      📅 {relatedItem.publishedDate ? 
                        new Date(relatedItem.publishedDate).toLocaleDateString('vi-VN') :
                        new Date(relatedItem.createdAt).toLocaleDateString('vi-VN')
                      }
                    </div>
                    <h4 className="related-news-title">{relatedItem.title}</h4>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
      
      <PtitFooter />
    </div>
  );
};

export default NewsDetailPage;
