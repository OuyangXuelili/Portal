import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import TopBar from '../components/TopBar';
import { newsService } from '../services/newsService';
import './UniversityOverview.css';
import HeroBanner from '../components/HeroBanner';
import './News.css';
const InternationalProjects = () => {
  const navigate = useNavigate();
  
  // State for projects from API
  const [allProjects, setAllProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('-publishedDate'); // Default sort by newest
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [projectsPerPage] = useState(9); // Hiển thị 9 dự án mỗi trang
  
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

  // Handle click on project item
  const handleProjectClick = (projectId) => {
    // Scroll to top before navigating
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    
    // Small delay to ensure smooth scroll completes before navigation
    setTimeout(() => {
      navigate(`/chuong-trinh-du-an/${projectId}`);
    }, 100);
  };

  // Fetch all projects from API
  useEffect(() => {
    const fetchAllProjects = async () => {
      try {
        setLoading(true);
        console.log('🔄 Fetching all projects from API...');
        const response = await newsService.getNews({ 
          status: 'published',
          type: 'Chương trình - dự án',
          sort: sortOption,
          limit: 100 // Get more projects for pagination
        });
        
        console.log('📡 API Response:', response);
        console.log('📊 Response data:', response.data);
        console.log('📰 Projects array:', response.data?.news);
        console.log('📏 Projects length:', response.data?.news ? response.data.news.length : 'No projects data');
        
        // Sửa lại: dữ liệu nằm trong response.data.news, không phải response.data
        if (response.data && response.data.news && response.data.news.length > 0) {
          console.log('✅ Successfully loaded', response.data.news.length, 'projects items');
          setAllProjects(response.data.news);
          setFilteredProjects(response.data.news);
        } else {
          console.log('⚠️ No projects found or empty response');
          setAllProjects([]);
          setFilteredProjects([]);
        }
      } catch (error) {
        console.error('❌ Error fetching projects:', error);
        setAllProjects([]);
        setFilteredProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAllProjects();
  }, [sortOption]);

  // Handle search and filter
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredProjects(allProjects);
    } else {
      const filtered = allProjects.filter(project =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.content?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProjects(filtered);
    }
    // Reset về trang 1 khi search hoặc filter
    setCurrentPage(1);
  }, [searchTerm, allProjects]);

  // Calculate pagination
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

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
        title="Chương trình - Dự án"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Hợp tác quốc tế &gt; Chương trình - Dự án</>}
      />
    
      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          <div className="news-container">
            <div className="news-filters">
              <input 
                type="text" 
                placeholder="Nhập thông tin tìm kiếm chương trình - dự án" 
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
                      <span className="category">🌐 Chương Trình - Dự Án</span>
                      <span className="date">📅 --/--/----</span>
                    </div>
                    <h3 className="title">Đang tải chương trình - dự án...</h3>
                    <div className="read-more">Đang tải...</div>
                  </div>
                ))
              ) : currentProjects && currentProjects.length > 0 ? (
                currentProjects.map((project) => (
                  <div 
                    key={project._id} 
                    className="news-card"
                    onClick={() => handleProjectClick(project._id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <img 
                      src={getImageUrl(project.imageUrl || project.image || project.thumbnail)} 
                      alt={project.title}
                      onError={(e) => {
                        e.target.src = "/images/trangchu.png";
                      }}
                    />
                    <div className="news-meta">
                      <span className="category">🌐 {project.type || 'Chương Trình - Dự Án'}</span>
                      <span className="date">
                        📅 {project.publishedDate ? 
                          new Date(project.publishedDate).toLocaleDateString('vi-VN') :
                          new Date(project.createdAt || Date.now()).toLocaleDateString('vi-VN')
                        }
                      </span>
                    </div>
                    <h3 className="title">{project.title}</h3>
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
                    <h3>Không tìm thấy chương trình - dự án nào</h3>
                    {searchTerm ? (
                      <p>Không có kết quả cho từ khóa "{searchTerm}"</p>
                    ) : (
                      <p>Hiện tại chưa có chương trình - dự án nào được đăng</p>
                    )}
                    <small>Debug: filteredProjects.length = {filteredProjects.length}</small>
                  </div>
                </div>
              )}
            </div>

            {/* Pagination */}
            {!loading && filteredProjects.length > projectsPerPage && (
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
                  Hiển thị {indexOfFirstProject + 1}-{Math.min(indexOfLastProject, filteredProjects.length)} 
                  trong tổng số {filteredProjects.length} chương trình - dự án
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

export default InternationalProjects;
