import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import { newsService } from '../services/newsService';
import './StudentActivities.css';
import './News.css';
import { FaDownload } from 'react-icons/fa';

const documents = [
  {
    id: 1,
    title: 'Quy chế quy định',
    file: '/docs/quyche.pdf',
  },
  {
    id: 2,
    title: 'Biểu mẫu sinh viên',
    file: '/docs/bieumau.pdf',
  },
];

const StudentActivities = () => {
  const navigate = useNavigate();
  
  // State for student activities from API
  const [allActivities, setAllActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('-publishedDate'); // Default sort by newest
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [activitiesPerPage] = useState(9); // Hiển thị 9 hoạt động mỗi trang
  
  // Helper function to get full image URL
  const getImageUrl = (imageUrl) => {
    console.log('🔍 Processing imageUrl:', imageUrl);
    
    if (!imageUrl) {
      console.log('➡️ No imageUrl, returning default');
      return "/images/sinhvien.jpg";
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

  // Handle click on activity item
  const handleActivityClick = (activityId) => {
    // Scroll to top before navigating
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    
    // Small delay to ensure smooth scroll completes before navigation
    setTimeout(() => {
      navigate(`/hoat-dong-sinh-vien/${activityId}`);
    }, 100);
  };

  // Fetch all student activities from API
  useEffect(() => {
    const fetchAllActivities = async () => {
      try {
        setLoading(true);
        console.log('🔄 Fetching all student activities from API...');
        const response = await newsService.getNews({ 
          status: 'published',
          type: 'Hoạt động sinh viên',
          sort: sortOption,
          limit: 100 // Get more activities for pagination
        });
        
        console.log('📡 API Response:', response);
        console.log('📊 Response data:', response.data);
        console.log('📰 Activities array:', response.data?.news);
        console.log('📏 Activities length:', response.data?.news ? response.data.news.length : 'No activities data');
        
        // Sửa lại: dữ liệu nằm trong response.data.news, không phải response.data
        if (response.data && response.data.news && response.data.news.length > 0) {
          console.log('✅ Successfully loaded', response.data.news.length, 'activities items');
          setAllActivities(response.data.news);
          setFilteredActivities(response.data.news);
        } else {
          console.log('⚠️ No activities found or empty response');
          setAllActivities([]);
          setFilteredActivities([]);
        }
      } catch (error) {
        console.error('❌ Error fetching student activities:', error);
        setAllActivities([]);
        setFilteredActivities([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAllActivities();
  }, [sortOption]);

  // Handle search and filter
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredActivities(allActivities);
    } else {
      const filtered = allActivities.filter(activity =>
        activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activity.content?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredActivities(filtered);
    }
    // Reset về trang 1 khi search hoặc filter
    setCurrentPage(1);
  }, [searchTerm, allActivities]);

  // Calculate pagination
  const indexOfLastActivity = currentPage * activitiesPerPage;
  const indexOfFirstActivity = indexOfLastActivity - activitiesPerPage;
  const currentActivities = filteredActivities.slice(indexOfFirstActivity, indexOfLastActivity);
  const totalPages = Math.ceil(filteredActivities.length / activitiesPerPage);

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
    <div className="sa-wrapper">
      <TopBar />
      <PtitHeader />

      {/* Hero banner */}
      <div className="sa-hero">
        <img
          src="/images/tainang2.jpg"
          alt="PTIT Star Scholarship 2025"
          className="sa-hero-image"
        />
        <div className="sa-hero-overlay">
          <div className="sa-hero-content">
            <h1 className="sa-hero-title">PTIT STAR SCHOLARSHIP 2025</h1>
            <p className="sa-hero-subtitle">
              Học bổng TINH HOA - TÀI NĂNG TOẢ SÁNG
            </p>
            <p className="sa-hero-info">
              Trị giá đến <strong>500 triệu đồng</strong> mỗi sinh viên
            </p>
            <p className="sa-hero-deadline">
              Hạn đăng ký: <strong>30/06/2025</strong>
            </p>
            <a href="https://tainang.ptit.edu.vn" className="sa-hero-button">
              Đăng ký ngay
            </a>
          </div>
        </div>
      </div>

      {/* News section */}
      <main className="sa-main-content">
        <div className="sa-container">
          <div className="sa-section-header">
            <p className="sa-section-subtitle">SINH VIÊN PTIT</p>
            <h1 className="sa-section-title">Hoạt động sinh viên</h1>
          </div>

          <div className="news-container">
            <div className="news-filters">
              <input 
                type="text" 
                placeholder="Nhập thông tin tìm kiếm hoạt động sinh viên" 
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
                      <span className="category">🎓 Hoạt động sinh viên</span>
                      <span className="date">📅 --/--/----</span>
                    </div>
                    <h3 className="title">Đang tải hoạt động...</h3>
                    <div className="read-more">Đang tải...</div>
                  </div>
                ))
              ) : currentActivities && currentActivities.length > 0 ? (
                currentActivities.map((activity) => (
                  <div 
                    key={activity._id} 
                    className="news-card"
                    onClick={() => handleActivityClick(activity._id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <img 
                      src={getImageUrl(activity.imageUrl || activity.image || activity.thumbnail)} 
                      alt={activity.title}
                      onError={(e) => {
                        e.target.src = "/images/sinhvien.jpg";
                      }}
                    />
                    <div className="news-meta">
                      <span className="category">🎓 {activity.type || 'Hoạt động sinh viên'}</span>
                      <span className="date">
                        📅 {activity.publishedDate ? 
                          new Date(activity.publishedDate).toLocaleDateString('vi-VN') :
                          new Date(activity.createdAt || Date.now()).toLocaleDateString('vi-VN')
                        }
                      </span>
                    </div>
                    <h3 className="title">{activity.title}</h3>
                    <div className="read-more">Xem thêm</div>
                  </div>
                ))
              ) : (
                <div className="no-news">
                  <p>Hiện tại không có hoạt động sinh viên nào được tìm thấy.</p>
                  {searchTerm && (
                    <p>Thử tìm kiếm với từ khóa khác hoặc <button onClick={() => setSearchTerm('')}>xóa bộ lọc</button></p>
                  )}
                </div>
              )}
            </div>

            {/* Pagination */}
            {!loading && filteredActivities.length > activitiesPerPage && (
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
                  Hiển thị {indexOfFirstActivity + 1}-{Math.min(indexOfLastActivity, filteredActivities.length)} 
                  trong tổng số {filteredActivities.length} hoạt động
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Regulation section */}
      <section className="sa-regulation-section">
        <div className="sa-regulation-text">
          <h2>Quy chế quy định</h2>
          <p>
            Các phương thức tuyển sinh, chính sách tuyển sinh, chính sách học bổng, xét tuyển các hệ, chương trình đào tạo của Học viện sẽ được cung cấp đầy đủ, chi tiết và cập nhật nhất
          </p>
        </div>

        <div className="sa-regulation-files">
          {documents.map((doc) => (
            <div className="sa-regulation-item" key={doc.id}>
              <a href={doc.file} className="sa-regulation-title" target="_blank" rel="noopener noreferrer">
                {doc.title}
              </a>
              <a href={doc.file} download className="sa-download-icon">
                <FaDownload size={18} color="#b12121" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <PtitFooter />
    </div>
  );
};

export default StudentActivities;
