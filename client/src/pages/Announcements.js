import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import TopBar from '../components/TopBar';
import { newsService } from '../services/newsService';
import './UniversityOverview.css';
import HeroBanner from '../components/HeroBanner';
import './News.css';


const Announcements = () => {
  const navigate = useNavigate();
  
  // State for announcements from API
  const [allAnnouncements, setAllAnnouncements] = useState([]);
  const [filteredAnnouncements, setFilteredAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('-publishedDate'); // Default sort by newest
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [announcementsPerPage] = useState(9); // Hiển thị 9 thông báo mỗi trang
  
  // Helper function to get full image URL
  const getImageUrl = (imageUrl) => {
    console.log('🔍 Processing imageUrl:', imageUrl);
    
    if (!imageUrl) {
      console.log('➡️ No imageUrl, returning default');
      return "/images/trangchu.png";
    }
    
    // Nếu imageUrl đã là full URL, chuyển thành relative URL để dùng proxy
    if (imageUrl.startsWith('http://localhost:5001/')) {
      const result = imageUrl.replace('http://localhost:5001', '');
      console.log('➡️ Converting full URL to relative:', result);
      return result;
    }
    
    // Nếu imageUrl đã là full URL khác, giữ nguyên
    if (imageUrl.startsWith('http')) {
      console.log('➡️ Keeping external URL:', imageUrl);
      return imageUrl;
    }
    
    // Nếu imageUrl bắt đầu bằng /uploads, sử dụng proxy
    if (imageUrl.startsWith('/uploads')) {
      console.log('➡️ Using proxy for uploads:', imageUrl);
      return imageUrl;
    }
    
    // Nếu chỉ là filename, tạo path với proxy
    if (!imageUrl.startsWith('/')) {
      const result = `/uploads/images/${imageUrl}`;
      console.log('➡️ Creating path for filename:', result);
      return result;
    }
    
    console.log('➡️ Default return:', imageUrl);
    return imageUrl;
  };

  // Handle click on announcement item
  const handleAnnouncementClick = (announcementId) => {
    // Scroll to top before navigating
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    
    // Small delay to ensure smooth scroll completes before navigation
    setTimeout(() => {
      navigate(`/thong-bao/${announcementId}`);
    }, 100);
  };

  // Fetch all announcements from API
  useEffect(() => {
    const fetchAllAnnouncements = async () => {
      try {
        setLoading(true);
        console.log('🔄 Fetching all announcements from API...');
        const response = await newsService.getNews({ 
          status: 'published',
          type: 'Thông báo',
          sort: sortOption,
          limit: 100 // Get more announcements for pagination
        });
        
        console.log('📡 API Response:', response);
        console.log('📊 Response data:', response.data);
        console.log('📰 Announcements array:', response.data?.news);
        console.log('📏 Announcements length:', response.data?.news ? response.data.news.length : 'No announcements data');
        
        // Sửa lại: dữ liệu nằm trong response.data.news, không phải response.data
        if (response.data && response.data.news && response.data.news.length > 0) {
          console.log('✅ Successfully loaded', response.data.news.length, 'announcement items');
          setAllAnnouncements(response.data.news);
          setFilteredAnnouncements(response.data.news);
        } else {
          console.log('⚠️ No announcements found or empty response');
          setAllAnnouncements([]);
          setFilteredAnnouncements([]);
        }
      } catch (error) {
        console.error('❌ Error fetching announcements:', error);
        setAllAnnouncements([]);
        setFilteredAnnouncements([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAllAnnouncements();
  }, [sortOption]);

  // Handle search and filter
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredAnnouncements(allAnnouncements);
    } else {
      const filtered = allAnnouncements.filter(announcement =>
        announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        announcement.content?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredAnnouncements(filtered);
    }
    // Reset về trang 1 khi search hoặc filter
    setCurrentPage(1);
  }, [searchTerm, allAnnouncements]);

  // Calculate pagination
  const indexOfLastAnnouncement = currentPage * announcementsPerPage;
  const indexOfFirstAnnouncement = indexOfLastAnnouncement - announcementsPerPage;
  const currentAnnouncements = filteredAnnouncements.slice(indexOfFirstAnnouncement, indexOfLastAnnouncement);
  const totalPages = Math.ceil(filteredAnnouncements.length / announcementsPerPage);

  // Pagination handlers
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Scroll to top when changing pages
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  };

  const handleSearch = () => {
    // Search logic is handled by useEffect above
    console.log('🔍 Searching for:', searchTerm);
  };

  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  };
  

  return (
    <div className="university-overview">
      <TopBar />
      <PtitHeader />

      {/* Breadcrumb */}
      <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Thông báo"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Tin tức & Sự kiện &gt; Thông báo</>}
      />
    
      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          <div className="news-container">
            <div className="news-filters">
              <input 
                type="text" 
                placeholder="Nhập thông tin tìm kiếm thông báo" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <select value={sortOption} onChange={handleSortChange}>
                <option value="-publishedDate">Mới nhất</option>
                <option value="publishedDate">Cũ nhất</option>
                <option value="title">Theo tên A-Z</option>
                <option value="-title">Theo tên Z-A</option>
              </select>
              <button onClick={handleSearch}>Tìm kiếm</button>
            </div>

            <div className="news-grid">
              {loading ? (
                Array(6).fill(0).map((_, index) => (
                  <div key={index} className="news-card loading">
                    <div className="news-image-placeholder">
                      <div style={{
                        backgroundColor: '#f0f0f0', 
                        width: '100%', 
                        height: '200px', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        borderRadius: '8px'
                      }}>
                        Đang tải...
                      </div>
                    </div>
                    <div className="news-meta">
                      <span className="category">📢 Thông Báo</span>
                      <span className="date">📅 --/--/----</span>
                    </div>
                    <h3 className="title">Đang tải thông báo...</h3>
                    <div className="read-more">Đang tải...</div>
                  </div>
                ))
              ) : currentAnnouncements && currentAnnouncements.length > 0 ? (
                currentAnnouncements.map((announcement) => (
                  <div 
                    key={announcement._id} 
                    className="news-card"
                    onClick={() => handleAnnouncementClick(announcement._id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <img 
                      src={getImageUrl(announcement.imageUrl || announcement.image || announcement.thumbnail)} 
                      alt={announcement.title}
                      onError={(e) => {
                        e.target.src = "/images/trangchu.png";
                      }}
                    />
                    <div className="news-meta">
                      <span className="category">📢 {announcement.type || 'Thông Báo'}</span>
                      <span className="date">
                        📅 {announcement.publishedDate ? 
                          new Date(announcement.publishedDate).toLocaleDateString('vi-VN') :
                          new Date(announcement.createdAt || Date.now()).toLocaleDateString('vi-VN')
                        }
                      </span>
                    </div>
                    <h3 className="title">{announcement.title}</h3>
                    <div className="read-more">Xem chi tiết →</div>
                  </div>
                ))
              ) : (
                <div className="no-news">
                  <div style={{
                    gridColumn: '1 / -1',
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    minHeight: '300px',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '8px',
                    border: '2px dashed #dee2e6',
                    flexDirection: 'column',
                    textAlign: 'center',
                    color: '#6c757d'
                  }}>
                    <h3>Không tìm thấy thông báo nào</h3>
                    {searchTerm ? (
                      <p>Không có kết quả cho từ khóa "{searchTerm}"</p>
                    ) : (
                      <p>Hiện tại chưa có thông báo nào được đăng</p>
                    )}
                    <small>Debug: filteredAnnouncements.length = {filteredAnnouncements.length}</small>
                  </div>
                </div>
              )}
            </div>

            {/* Pagination */}
            {!loading && filteredAnnouncements.length > announcementsPerPage && (
              <div className="pagination-container">
                <div className="pagination">
                  {/* Previous button */}
                  <button 
                    className={`page-btn prev ${currentPage === 1 ? 'disabled' : ''}`}
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                  >
                    ‹
                  </button>
                  
                  {/* Page numbers */}
                  {Array.from({ length: Math.min(totalPages, 10) }, (_, index) => {
                    let pageNumber;
                    
                    if (totalPages <= 10) {
                      // Nếu có ít hơn hoặc bằng 10 trang, hiển thị tất cả
                      pageNumber = index + 1;
                    } else {
                      // Nếu có hơn 10 trang, hiển thị thông minh
                      if (currentPage <= 6) {
                        pageNumber = index + 1;
                      } else if (currentPage > totalPages - 5) {
                        pageNumber = totalPages - 9 + index;
                      } else {
                        pageNumber = currentPage - 5 + index;
                      }
                    }
                    
                    // Đảm bảo pageNumber nằm trong phạm vi hợp lệ
                    if (pageNumber < 1 || pageNumber > totalPages) return null;
                    
                    return (
                      <button
                        key={pageNumber}
                        className={`page-btn ${currentPage === pageNumber ? 'active' : ''}`}
                        onClick={() => handlePageChange(pageNumber)}
                      >
                        {pageNumber}
                      </button>
                    );
                  })}
                  
                  {/* Show dots if there are more pages */}
                  {totalPages > 10 && currentPage < totalPages - 5 && (
                    <>
                      <span className="page-dots">...</span>
                      <button
                        className="page-btn"
                        onClick={() => handlePageChange(totalPages)}
                      >
                        {totalPages}
                      </button>
                    </>
                  )}
                  
                  {/* Next button */}
                  <button 
                    className={`page-btn next ${currentPage === totalPages ? 'disabled' : ''}`}
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                  >
                    ›
                  </button>
                </div>
                
                {/* Page info */}
                <div className="page-info">
                  Hiển thị {indexOfFirstAnnouncement + 1}-{Math.min(indexOfLastAnnouncement, filteredAnnouncements.length)} 
                  trong tổng số {filteredAnnouncements.length} thông báo
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <PtitFooter />
    </div>
  );
};

export default Announcements;
