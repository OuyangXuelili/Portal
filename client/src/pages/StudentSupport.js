import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import { newsService } from '../services/newsService';
import './StudentSupport.css';
import './News.css';
import HeroBanner from '../components/HeroBanner';

const StudentSupport = () => {
  const navigate = useNavigate();
  
  // State for support posts from API
  const [allSupports, setAllSupports] = useState([]);
  const [filteredSupports, setFilteredSupports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('-publishedDate'); // Default sort by newest
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [supportsPerPage] = useState(9); // Hiển thị 9 hỗ trợ mỗi trang
  
  // Helper function to get full image URL
  const getImageUrl = (imageUrl) => {
    console.log('🔍 Processing imageUrl:', imageUrl);
    
    if (!imageUrl) {
      console.log('➡️ No imageUrl, returning default');
      return "/images/thongbao.png";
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

  // Handle click on support item
  const handleSupportClick = (supportId) => {
    // Scroll to top before navigating
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    
    // Small delay to ensure smooth scroll completes before navigation
    setTimeout(() => {
      navigate(`/ho-tro-sinh-vien/${supportId}`);
    }, 100);
  };

  // Fetch all support posts from API
  useEffect(() => {
    const fetchAllSupports = async () => {
      try {
        setLoading(true);
        console.log('🔄 Fetching all support posts from API...');
        const response = await newsService.getNews({ 
          status: 'published',
          type: 'Hỗ trợ sinh viên',
          sort: sortOption,
          limit: 100 // Get more support posts for pagination
        });
        
        console.log('📡 API Response:', response);
        console.log('📊 Response data:', response.data);
        console.log('📰 Support posts array:', response.data?.news);
        console.log('📏 Support posts length:', response.data?.news ? response.data.news.length : 'No support data');
        
        // Sửa lại: dữ liệu nằm trong response.data.news, không phải response.data
        if (response.data && response.data.news && response.data.news.length > 0) {
          console.log('✅ Successfully loaded', response.data.news.length, 'support items');
          setAllSupports(response.data.news);
          setFilteredSupports(response.data.news);
        } else {
          console.log('⚠️ No support posts found or empty response');
          setAllSupports([]);
          setFilteredSupports([]);
        }
      } catch (error) {
        console.error('❌ Error fetching support posts:', error);
        setAllSupports([]);
        setFilteredSupports([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAllSupports();
  }, [sortOption]);

  // Handle search and filter
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredSupports(allSupports);
    } else {
      const filtered = allSupports.filter(support =>
        support.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        support.content?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredSupports(filtered);
    }
    // Reset về trang 1 khi search hoặc filter
    setCurrentPage(1);
  }, [searchTerm, allSupports]);

  // Calculate pagination
  const indexOfLastSupport = currentPage * supportsPerPage;
  const indexOfFirstSupport = indexOfLastSupport - supportsPerPage;
  const currentSupports = filteredSupports.slice(indexOfFirstSupport, indexOfLastSupport);
  const totalPages = Math.ceil(filteredSupports.length / supportsPerPage);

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
    <div className="student-support">
      <TopBar />
      <PtitHeader />
      <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Hỗ trợ Sinh viên"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Sinh Viên &gt; Hỗ trợ Sinh viên</>}
      />
      
      <main className="ssup-main-content">
        <div className="ssup-container">
          <h2 className="ssup-section-title">Thông báo hỗ trợ sinh viên</h2>

          <div className="news-container">
            <div className="news-filters">
              <input 
                type="text" 
                placeholder="Nhập thông tin tìm kiếm hỗ trợ sinh viên" 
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
                      <span className="category">🏷️ Hỗ trợ sinh viên</span>
                      <span className="date">📅 --/--/----</span>
                    </div>
                    <h3 className="title">Đang tải hỗ trợ...</h3>
                    <div className="read-more">Đang tải...</div>
                  </div>
                ))
              ) : currentSupports && currentSupports.length > 0 ? (
                currentSupports.map((support) => (
                  <div 
                    key={support._id} 
                    className="news-card"
                    onClick={() => handleSupportClick(support._id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <img 
                      src={getImageUrl(support.imageUrl || support.image || support.thumbnail)} 
                      alt={support.title}
                      onError={(e) => {
                        e.target.src = "/images/thongbao.png";
                      }}
                    />
                    <div className="news-meta">
                      <span className="category">🏷️ {support.type || 'Hỗ trợ sinh viên'}</span>
                      <span className="date">
                        📅 {support.publishedDate ? 
                          new Date(support.publishedDate).toLocaleDateString('vi-VN') :
                          new Date(support.createdAt || Date.now()).toLocaleDateString('vi-VN')
                        }
                      </span>
                    </div>
                    <h3 className="title">{support.title}</h3>
                    <div className="read-more">Xem thêm</div>
                  </div>
                ))
              ) : (
                <div className="no-news">
                  <p>Hiện tại không có thông tin hỗ trợ sinh viên nào được tìm thấy.</p>
                  {searchTerm && (
                    <p>Thử tìm kiếm với từ khóa khác hoặc <button onClick={() => setSearchTerm('')}>xóa bộ lọc</button></p>
                  )}
                </div>
              )}
            </div>

            {/* Pagination */}
            {!loading && filteredSupports.length > supportsPerPage && (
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
                  Hiển thị {indexOfFirstSupport + 1}-{Math.min(indexOfLastSupport, filteredSupports.length)} 
                  trong tổng số {filteredSupports.length} hỗ trợ
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default StudentSupport;
