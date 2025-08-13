import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import TopBar from '../components/TopBar';
import { newsService } from '../services/newsService';
import './PublicHomePage.css';
import '../styles/Gallery.css';

const PublicHomePage = () => {

  console.log('🚀 PublicHomePage component loaded');

  const navigate = useNavigate();

  // State for news from API
  const [featuredNews, setFeaturedNews] = useState([]);
  const [loadingNews, setLoadingNews] = useState(true);

  // State for events from API
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);

  // State for student activities from API
  const [featuredStudentActivities, setFeaturedStudentActivities] = useState([]);
  const [loadingStudentActivities, setLoadingStudentActivities] = useState(true);

  // State for announcements from API
  const [featuredAnnouncements, setFeaturedAnnouncements] = useState([]);
  const [loadingAnnouncements, setLoadingAnnouncements] = useState(true);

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

  // Handle click on news item
  const handleNewsClick = (newsId) => {
    // Scroll to top before navigating
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });

    // Small delay to ensure smooth scroll completes before navigation
    setTimeout(() => {
      navigate(`/tin-tuc/${newsId}`);
    }, 100);
  };

  // Featured articles data
  const featuredArticles = [
    {
      id: 1,
      category: "HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG",
      title: "Tiên phong đào tạo liên ngành Kinh tế, Báo chí, Truyền thông và Công nghệ số",
      description: "Học viện đã và đang là Cơ sở đào tạo bậc đại học công lập đầu tiên trong cung cấp nguồn nhân lực chất lượng cao trong thời đại kỹ nguyên số với nhiều chương trình đào tạo liên ngành, liên tích hợp, kết hợp công nghệ số với các ngành Kinh tế, Truyền thông lần đầu tiên được đào tạo tại Việt nam như Công nghệ Đa phương tiện (2011), Truyền thông đa phương tiện (2015), Công nghệ Tài chính (2021), Thiết kế và Phát triển Game (2024)... Cùng với các ngành đào tạo liên ngành khác như Marketing (định hướng Marketing số), Thương mại Điện tử, Báo chí (định hướng Báo chí số) ... trên cơ sở khai thác kinh nghiệm và uy tín trong đào tạo nhóm ngành Công nghệ thông tin, Điện tử, Viễn thông và các khối ngành Kinh tế và Truyền thông - Báo chí.",
      image: "/images/trangchu.png"
    },
    {
      id: 2,
      category: "HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG",
      title: "Tiên phong trong Đổi mới sáng tạo và chuyển đổi số giáo dục Đại học",
      description: "Học viện Công nghệ Bưu chính Viễn thông là 1 trong 7 trường Đại học đào tạo nguồn nhân lực An toàn thông tin trong điểm Quốc gia từ năm 2013; 1 trong 5 trường đại học thuộc liên minh các cơ sở giáo dục đào tạo ngành Vi mạch bán dẫn từ năm 2023. Là đơn vị giáo dục duy nhất của Việt Nam nhận giải thưởng Công nghệ thông tin uy tín ASOCIO 2024 hạng mục Giáo dục số, được tổ chức SCImago bình chọn giữ vị trí số 1 về tiêu chí đổi mới sáng tạo trong bảng xếp hạng các cơ sở nghiên cứu khoa học tại Việt Nam. Trong lĩnh vực khoa học máy tính, Học viện cũng là Cơ sở giáo dục Đại học duy nhất tại Việt Nam được xếp hạng trong bảng xếp hạng về CS Ranking Châu Á.",
      image: "/images/trangchu.png"
    },
    {
      id: 3,
      category: "HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG",
      title: "Cơ sở Giáo dục Đại học trong điểm Quốc gia về kỹ thuật, công nghệ",
      description: "Với vị thế và uy tín gần 75 năm trong đào tạo các ngành công nghệ số như Công nghệ thông tin, Trí tuệ Nhân tạo, Kỹ thuật Dữ liệu, Vĩ mạch bán dẫn, Công nghệ Đa phương tiện, Kỹ thuật điều khiển và Tự động hóa (Robotics), Điện tử Viễn thông, Điện - Điện tử... Học viện Công nghệ Bưu chính Viễn thông đóng vai trò hạt nhân, nòng cốt trong đào tạo nguồn nhân lực chất lượng cao và nhân tài, được Nhà nước ưu tiên đầu tư tiềm lực nghiên cứu, phát triển và đổi mới sáng tạo phục vụ các lĩnh vực công nghệ cao, công nghệ chiến lược và chuyển đổi số quốc gia. Là trường công lập có năng lực, uy tín hàng đầu về đào tạo, nghiên cứu một số ngành, lĩnh vực công nghệ then chốt, mũi nhọn.",
      image: "/images/trangchu.png"
    }
  ];

  // Fetch latest news from API
  useEffect(() => {
    const fetchLatestNews = async () => {
      try {
        setLoadingNews(true);
        console.log('🔄 Fetching news from API...');
        const response = await newsService.getNews({
          limit: 3,
          status: 'published',
          type: 'Tin tức',
          sort: '-publishedDate'
        });

        console.log('📡 API Response:', response);
        console.log('📊 Response data:', response.data);
        console.log('� News array:', response.data?.news);
        console.log('📏 News length:', response.data?.news ? response.data.news.length : 'No news data');

        // Sửa lại: dữ liệu nằm trong response.data.news, không phải response.data
        if (response.data && response.data.news && response.data.news.length > 0) {
          console.log('✅ Setting featured news with', response.data.news.length, 'items');
          setFeaturedNews(response.data.news);

          // Debug: log để xem cấu trúc dữ liệu
          console.log('📰 Featured News Data:', response.data.news);
          response.data.news.forEach((news, index) => {
            const finalImageUrl = getImageUrl(news.imageUrl || news.image || news.thumbnail);
            console.log(`📄 News ${index + 1}:`, {
              title: news.title,
              originalImageUrl: news.imageUrl,
              finalImageUrl: finalImageUrl
            });
          });
        } else {
          console.log('⚠️ No news data found or empty response');
          setFeaturedNews([]); // Đảm bảo state được reset
        }
      } catch (error) {
        console.error('❌ Error fetching news:', error);
        setFeaturedNews([]); // Set empty array on error
      } finally {
        setLoadingNews(false);
        console.log('🏁 Loading finished');
      }
    };

    fetchLatestNews();
  }, []);

  // Fetch latest events from API
  useEffect(() => {
    const fetchLatestEvents = async () => {
      try {
        setLoadingEvents(true);
        console.log('🔄 Fetching events from API...');
        const response = await newsService.getNews({
          limit: 3,
          status: 'published',
          type: 'Sự kiện',
          sort: '-publishedDate'
        });

        console.log('📡 Events API Response:', response);
        console.log('📊 Events Response data:', response.data);
        console.log('📅 Events array:', response.data?.news);
        console.log('📏 Events length:', response.data?.news ? response.data.news.length : 'No events data');

        if (response.data && response.data.news && response.data.news.length > 0) {
          console.log('✅ Setting featured events with', response.data.news.length, 'items');
          setFeaturedEvents(response.data.news);

          // Debug: log để xem cấu trúc dữ liệu events
          console.log('📅 Featured Events Data:', response.data.news);
          response.data.news.forEach((event, index) => {
            const finalImageUrl = getImageUrl(event.imageUrl || event.image || event.thumbnail);
            console.log(`📅 Event ${index + 1}:`, {
              title: event.title,
              type: event.type,
              originalImageUrl: event.imageUrl,
              finalImageUrl: finalImageUrl
            });
          });
        } else {
          console.log('⚠️ No events data found or empty response');
          setFeaturedEvents([]); // Đảm bảo state được reset
        }
      } catch (error) {
        console.error('❌ Error fetching events:', error);
        setFeaturedEvents([]); // Set empty array on error
      } finally {
        setLoadingEvents(false);
        console.log('🏁 Events loading finished');
      }
    };

    fetchLatestEvents();
  }, []);

  // Fetch latest student activities from API
  useEffect(() => {
    const fetchLatestStudentActivities = async () => {
      try {
        setLoadingStudentActivities(true);
        console.log('🔄 Fetching student activities from API...');
        const response = await newsService.getNews({
          limit: 4,
          status: 'published',
          type: 'Hoạt động sinh viên',
          sort: '-publishedDate'
        });

        console.log('📡 Student Activities API Response:', response);
        console.log('📊 Student Activities Response data:', response.data);
        console.log('🎓 Student Activities array:', response.data?.news);
        console.log('📏 Student Activities length:', response.data?.news ? response.data.news.length : 'No student activities data');

        if (response.data && response.data.news && response.data.news.length > 0) {
          console.log('✅ Setting featured student activities with', response.data.news.length, 'items');
          setFeaturedStudentActivities(response.data.news);

          // Debug: log để xem cấu trúc dữ liệu student activities
          console.log('🎓 Featured Student Activities Data:', response.data.news);
          response.data.news.forEach((activity, index) => {
            const finalImageUrl = getImageUrl(activity.imageUrl || activity.image || activity.thumbnail);
            console.log(`🎓 Student Activity ${index + 1}:`, {
              title: activity.title,
              type: activity.type,
              originalImageUrl: activity.imageUrl,
              finalImageUrl: finalImageUrl
            });
          });
        } else {
          console.log('⚠️ No student activities data found or empty response');
          setFeaturedStudentActivities([]); // Đảm bảo state được reset
        }
      } catch (error) {
        console.error('❌ Error fetching student activities:', error);
        setFeaturedStudentActivities([]); // Set empty array on error
      } finally {
        setLoadingStudentActivities(false);
        console.log('🏁 Student activities loading finished');
      }
    };

    fetchLatestStudentActivities();
  }, []);

  // Fetch latest announcements from API
  useEffect(() => {
    const fetchLatestAnnouncements = async () => {
      try {
        setLoadingAnnouncements(true);
        console.log('🔄 Fetching announcements from API...');
        const response = await newsService.getNews({
          limit: 6,
          status: 'published',
          type: 'Thông báo',
          sort: '-publishedDate'
        });

        console.log('📡 Announcements API Response:', response);
        console.log('📊 Announcements Response data:', response.data);
        console.log('📢 Announcements array:', response.data?.news);
        console.log('📏 Announcements length:', response.data?.news ? response.data.news.length : 'No announcements data');

        if (response.data && response.data.news && response.data.news.length > 0) {
          console.log('✅ Setting featured announcements with', response.data.news.length, 'items');
          setFeaturedAnnouncements(response.data.news);

          // Debug: log để xem cấu trúc dữ liệu announcements
          console.log('📢 Featured Announcements Data:', response.data.news);
          response.data.news.forEach((announcement, index) => {
            const finalImageUrl = getImageUrl(announcement.imageUrl || announcement.image || announcement.thumbnail);
            console.log(`📢 Announcement ${index + 1}:`, {
              title: announcement.title,
              type: announcement.type,
              originalImageUrl: announcement.imageUrl,
              finalImageUrl: finalImageUrl
            });
          });
        } else {
          console.log('⚠️ No announcements data found or empty response');
          setFeaturedAnnouncements([]); // Đảm bảo state được reset
        }
      } catch (error) {
        console.error('❌ Error fetching announcements:', error);
        setFeaturedAnnouncements([]); // Set empty array on error
      } finally {
        setLoadingAnnouncements(false);
        console.log('🏁 Announcements loading finished');
      }
    };

    fetchLatestAnnouncements();
  }, []);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  // Hero banner slides
  const heroBannerSlides = [
    {
      id: 1,
      image: "/images/tc1.png",
      title: "TRƯỜNG TRỌNG ĐIỂM QUỐC GIA VỀ KỸ THUẬT, CÔNG NGHỆ",
      subtitle: "Học viện Công nghệ Bưu chính Viễn thông",
      buttonText: "Xem thêm"
    },
    {
      id: 2,
      image: "/images/tc2.png",
      title: "ĐÀO TẠO NGUỒN NHÂN LỰC CHẤT LƯỢNG CAO",
      subtitle: "Tiên phong trong công nghệ và đổi mới sáng tạo",
      buttonText: "Tìm hiểu thêm"
    }
  ];

  // Auto slide effect for featured articles
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prevSlide) =>
        prevSlide === featuredArticles.length - 1 ? 0 : prevSlide + 1
      );
    }, 20000); // 20 seconds

    return () => clearInterval(slideInterval);
  }, [featuredArticles.length]);

  // Auto slide effect for hero banner
  useEffect(() => {
    const heroSlideInterval = setInterval(() => {
      setCurrentHeroSlide((prevSlide) =>
        prevSlide === heroBannerSlides.length - 1 ? 0 : prevSlide + 1
      );
    }, 5000); // 5 seconds for hero banner

    return () => clearInterval(heroSlideInterval);
  }, [heroBannerSlides.length]);

  // Manual navigation for hero banner
  const nextHeroSlide = () => {
    setCurrentHeroSlide((prevSlide) =>
      prevSlide === heroBannerSlides.length - 1 ? 0 : prevSlide + 1
    );
  };

  const prevHeroSlide = () => {
    setCurrentHeroSlide((prevSlide) =>
      prevSlide === 0 ? heroBannerSlides.length - 1 : prevSlide - 1
    );
  };
  return (
    <div className="public-home">
      {/* Top Bar (Red) */}
      <TopBar />
      <PtitHeader />

      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-slideshow">
          <div className="hero-slide" style={{ backgroundImage: `url(${heroBannerSlides[currentHeroSlide].image})` }}>
          </div>
        </div>

        {/* Navigation arrows */}
        <button className="nav-arrow nav-left" onClick={prevHeroSlide}>‹</button>
        <button className="nav-arrow nav-right" onClick={nextHeroSlide}>›</button>

        {/* Hero slide indicators */}
        <div className="hero-indicators">
          {heroBannerSlides.map((_, index) => (
            <button
              key={index}
              className={`hero-indicator ${index === currentHeroSlide ? 'active' : ''}`}
              onClick={() => setCurrentHeroSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* News Section */}
      <section className="news-section">
        <div className="container">
          {/* Featured Article */}
          <div className="featured-article">
            <div className="featured-content">
              <div className="featured-category">{featuredArticles[currentSlide].category}</div>
              <h1 className="featured-title">
                {featuredArticles[currentSlide].title}
              </h1>
              <p className="featured-description">
                {featuredArticles[currentSlide].description}
              </p>
            </div>
            <div className="featured-images">
              <img src={featuredArticles[currentSlide].image} alt="PTIT Technology" className="featured-img-large" />
            </div>
          </div>

          {/* Slide indicators */}
          <div className="slide-indicators">
            {featuredArticles.map((_, index) => (
              <button
                key={index}
                className={`slide-indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>

          <div className="section-header">
            <div className="section-top-title">TIN TỨC SỰ KIỆN</div>
            <h2 className="section-main-title">Tin tức nổi bật</h2>
          </div>

          <div className="news-grid-featured">
            {loadingNews ? (
              // Loading state
              Array(3).fill(0).map((_, index) => (
                <article key={index} className="featured-news-card">
                  <div className="featured-news-image">
                    <div style={{ backgroundColor: '#f0f0f0', width: '100%', height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      Đang tải...
                    </div>
                  </div>
                  <div className="featured-news-content">
                    <div className="featured-news-date">
                      <span className="date-icon">📅</span>
                      <span>--/--/----</span>
                    </div>
                    <h3 className="featured-news-title">Đang tải tin tức...</h3>
                  </div>
                </article>
              ))
            ) : featuredNews && featuredNews.length > 0 ? (
              // Display actual news from API
              featuredNews.map((news, index) => (
                <article
                  key={news._id || index}
                  className="featured-news-card"
                  onClick={() => handleNewsClick(news._id)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="featured-news-image">
                    <img
                      src={getImageUrl(news.imageUrl || news.image || news.thumbnail)}
                      alt={news.title}
                      onLoad={() => {
                        console.log('✅ Image loaded successfully:', getImageUrl(news.imageUrl));
                      }}
                      onError={(e) => {
                        console.error('❌ Image failed to load:', getImageUrl(news.imageUrl));
                        console.error('❌ Failed URL:', e.target.src);
                        console.error('❌ Original imageUrl:', news.imageUrl);
                        // Test thử URL khác
                        console.log('🧪 Testing direct URL:', `http://localhost:5001${getImageUrl(news.imageUrl).replace('http://localhost:5001', '')}`);
                        // Fallback to default PTIT image if API image fails to load
                        e.target.src = "/images/trangchu.png";
                      }}
                    />
                  </div>
                  <div className="featured-news-content">
                    <div className="featured-news-date">
                      <span className="date-icon">📅</span>
                      <span>
                        {news.publishedDate ?
                          new Date(news.publishedDate).toLocaleDateString('vi-VN') :
                          new Date(news.createdAt || Date.now()).toLocaleDateString('vi-VN')
                        }
                      </span>
                    </div>
                    <h3 className="featured-news-title">{news.title}</h3>
                  </div>
                </article>
              ))
            ) : (
              // No news available from API
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '300px',
                backgroundColor: '#f8f9fa',
                borderRadius: '8px',
                border: '2px dashed #dee2e6'
              }}>
                <div style={{ textAlign: 'center', color: '#6c757d' }}>
                  <h3>Không có tin tức nào để hiển thị</h3>
                  <p>Vui lòng kiểm tra kết nối API hoặc thêm tin tức vào database</p>
                  <small>Debug: featuredNews.length = {featuredNews.length}</small>
                </div>
              </div>
            )}
          </div>

          {/* Xem thêm button */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '40px'
          }}>
            <button
              className="see-more-btn"
              onClick={() => navigate('/news')}
              style={{
                backgroundColor: '#dc3545',
                color: 'white',
                padding: '12px 30px',
                border: 'none',
                borderRadius: '5px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#c82333';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#dc3545';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Xem thêm
            </button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="statistics-section" style={{
        backgroundColor: '#dc3545',
        color: 'white',
        padding: '50px 0',
        marginTop: '0'
      }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div className="stats-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(2, auto)',
            gap: '40px 60px',
            textAlign: 'left'
          }}>
            {/* Stat 1 */}
            <div className="stat-item">
              <div className="stat-number" style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                marginBottom: '8px',
                lineHeight: '1'
              }}>
                #1
              </div>
              <div className="stat-description" style={{
                fontSize: '0.9rem',
                lineHeight: '1.3',
                opacity: '0.95'
              }}>
                về Đổi mới sáng tạo theo xếp hạng của Scimago năm 2024
              </div>
            </div>

            {/* Stat 2 */}
            <div className="stat-item">
              <div className="stat-number" style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                marginBottom: '8px',
                lineHeight: '1'
              }}>
                30+
              </div>
              <div className="stat-description" style={{
                fontSize: '0.9rem',
                lineHeight: '1.3',
                opacity: '0.95'
              }}>
                Chương trình đào tạo trình độ Đại học
              </div>
            </div>

            {/* Stat 3 */}
            <div className="stat-item">
              <div className="stat-number" style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                marginBottom: '8px',
                lineHeight: '1'
              }}>
                10
              </div>
              <div className="stat-description" style={{
                fontSize: '0.9rem',
                lineHeight: '1.3',
                opacity: '0.95'
              }}>
                Chương trình đào tạo Thạc sĩ và Tiến sĩ
              </div>
            </div>

            {/* Stat 4 */}
            <div className="stat-item">
              <div className="stat-number" style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                marginBottom: '8px',
                lineHeight: '1'
              }}>
                03
              </div>
              <div className="stat-description" style={{
                fontSize: '0.9rem',
                lineHeight: '1.3',
                opacity: '0.95'
              }}>
                Văn phòng hợp tác nghiên cứu đào tạo, Liên kết đào tạo tại Nhật Bản và Hàn Quốc
              </div>
            </div>

            {/* Stat 5 */}
            <div className="stat-item">
              <div className="stat-number" style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                marginBottom: '8px',
                lineHeight: '1'
              }}>
                07
              </div>
              <div className="stat-description" style={{
                fontSize: '0.9rem',
                lineHeight: '1.3',
                opacity: '0.95'
              }}>
                Cơ sở nghiên cứu, đào tạo Đại học và đào tạo ngắn hạn trên toàn lãnh thổ Việt Nam
              </div>
            </div>

            {/* Stat 6 */}
            <div className="stat-item">
              <div className="stat-number" style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                marginBottom: '8px',
                lineHeight: '1'
              }}>
                400+
              </div>
              <div className="stat-description" style={{
                fontSize: '0.9rem',
                lineHeight: '1.3',
                opacity: '0.95'
              }}>
                Đối tác trong và ngoài nước
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="events-section" style={{ backgroundColor: '#f8f9fa', padding: '80px 0' }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="section-top-title" style={{
              color: '#dc3545',
              fontSize: '14px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '10px'
            }}>
              TIN TỨC SỰ KIỆN
            </div>
            <h2 className="section-main-title" style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              color: '#2c3e50',
              margin: '0'
            }}>
              Sự kiện
            </h2>
          </div>

          <div className="events-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '30px',
            marginBottom: '40px'
          }}>
            {loadingEvents ? (
              // Loading state
              Array(3).fill(0).map((_, index) => (
                <article key={index} className="event-card" style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}>
                  <div className="event-image" style={{ position: 'relative', height: '250px' }}>
                    <div style={{
                      backgroundColor: '#f0f0f0',
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      Đang tải...
                    </div>
                  </div>
                  <div className="event-content" style={{ padding: '20px' }}>
                    <div className="event-date" style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '15px',
                      color: '#dc3545',
                      fontSize: '14px'
                    }}>
                      <span className="date-icon" style={{ marginRight: '8px' }}>📅</span>
                      <span>--/--/----</span>
                    </div>
                    <h3 className="event-title" style={{
                      fontSize: '1.2rem',
                      fontWeight: 'bold',
                      color: '#2c3e50',
                      lineHeight: '1.4',
                      margin: '0'
                    }}>
                      Đang tải sự kiện...
                    </h3>
                  </div>
                </article>
              ))
            ) : featuredEvents && featuredEvents.length > 0 ? (
              // Display actual events from API
              featuredEvents.map((event, index) => (
                <article
                  key={event._id || index}
                  className="event-card"
                  onClick={() => {
                    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                    setTimeout(() => {
                      navigate(`/tin-tuc/${event._id}`);
                    }, 100);
                  }}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                  }}
                >
                  <div className="event-image" style={{ position: 'relative', height: '250px' }}>
                    <img
                      src={getImageUrl(event.imageUrl || event.image || event.thumbnail)}
                      alt={event.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                      onError={(e) => {
                        e.target.src = "/images/trangchu.png";
                      }}
                    />
                    {/* Date badge overlay */}
                    <div style={{
                      position: 'absolute',
                      top: '15px',
                      left: '15px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      padding: '8px 12px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {event.publishedDate ?
                        new Date(event.publishedDate).toLocaleDateString('vi-VN', {
                          day: '2-digit',
                          month: '2-digit'
                        }) :
                        new Date(event.createdAt || Date.now()).toLocaleDateString('vi-VN', {
                          day: '2-digit',
                          month: '2-digit'
                        })
                      }
                    </div>
                  </div>
                  <div className="event-content" style={{ padding: '20px' }}>
                    <div className="event-date" style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '15px',
                      color: '#dc3545',
                      fontSize: '14px'
                    }}>
                      <span className="date-icon" style={{ marginRight: '8px' }}>🕐</span>
                      <span>
                        {event.publishedDate ?
                          new Date(event.publishedDate).toLocaleDateString('vi-VN') + ' 08:00 - 17:00' :
                          new Date(event.createdAt || Date.now()).toLocaleDateString('vi-VN') + ' 08:00 - 17:00'
                        }
                      </span>
                    </div>
                    <h3 className="event-title" style={{
                      fontSize: '1.2rem',
                      fontWeight: 'bold',
                      color: '#2c3e50',
                      lineHeight: '1.4',
                      margin: '0'
                    }}>
                      {event.title}
                    </h3>
                  </div>
                </article>
              ))
            ) : (
              // No events available from API
              <div style={{
                gridColumn: '1 / -1',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '300px',
                backgroundColor: 'white',
                borderRadius: '8px',
                border: '2px dashed #dee2e6'
              }}>
                <div style={{ textAlign: 'center', color: '#6c757d' }}>
                  <h3>Không có sự kiện nào để hiển thị</h3>
                  <p>Vui lòng kiểm tra kết nối API hoặc thêm sự kiện vào database</p>
                  <small>Debug: featuredEvents.length = {featuredEvents.length}</small>
                </div>
              </div>
            )}
          </div>

          {/* Xem thêm events button */}
          <div style={{
            display: 'flex',
            justifyContent: 'center'
          }}>
            <button
              className="see-more-events-btn"
              onClick={() => navigate('/events')}
              style={{
                backgroundColor: '#dc3545',
                color: 'white',
                padding: '12px 30px',
                border: 'none',
                borderRadius: '5px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#c82333';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#dc3545';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Xem thêm
            </button>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="education-section" style={{
        background: 'linear-gradient(135deg, #dc3545 0%, #1e3c72 100%)',
        padding: '100px 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', position: 'relative', zIndex: 2 }}>
          <div className="education-flex-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '80px' }}>
            {/* Left side - Image */}
            <div className="education-image" style={{ flex: '0 0 400px' }}>
              <img
                src="/images/graduation.jpg"
                alt="Graduation"
                style={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: '15px',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                }}
                onError={(e) => {
                  e.target.src = "/images/trangchu.png";
                }}
              />
            </div>

            {/* Right side - Content */}
            <div className="education-content" style={{ flex: 1, color: 'white' }}>
              <div style={{
                fontSize: '14px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginBottom: '20px',
                opacity: '0.9'
              }}>
                ĐÀO TẠO
              </div>

              <h2 style={{
                fontSize: '3rem',
                fontWeight: 'bold',
                lineHeight: '1.2',
                marginBottom: '30px',
                margin: '0 0 30px 0'
              }}>
                Giáo dục đào tạo<br />
                Triết lý giáo dục
              </h2>

              <div style={{
                fontSize: '16px',
                fontWeight: 'bold',
                marginBottom: '25px',
                opacity: '0.95'
              }}>
                Tri thức - Sáng tạo - Đạo đức - Trách nhiệm
              </div>

              <p style={{
                fontSize: '16px',
                lineHeight: '1.7',
                marginBottom: '40px',
                opacity: '0.9'
              }}>
                Là phương châm xuyên suốt định hướng cho các hoạt động đào tạo,
                nghiên cứu của Học viện hướng tới mục tiêu đào tạo ra những con người
                "vừa có tài vừa có đức" để đóng góp cho sự phát triển chung của ngành,
                của đất nước, của nhân loại.
              </p>
            </div>
          </div>

          {/* Education Cards */}
          <div className="education-cards-wrapper">
            {/* Card 1 - Đào tạo Đại học */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '40px 30px',
              textAlign: 'center',
              border: '1px solid rgba(255,255,255,0.2)',
              transition: 'transform 0.3s ease, background-color 0.3s ease'
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
              }}
            >
              <div style={{
                width: '80px',
                height: '80px',
                margin: '0 auto 25px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem'
              }}>
                🎓
              </div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: 'white',
                marginBottom: '20px',
                margin: '0 0 20px 0'
              }}>
                Đào tạo Đại học
              </h3>
              <button style={{
                backgroundColor: 'transparent',
                border: '2px solid white',
                color: 'white',
                padding: '12px 25px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'white';
                  e.target.style.color = '#dc3545';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = 'white';
                }}
                onClick={() => navigate('/undergraduate')}
              >
                Tìm hiểu thêm
              </button>
            </div>

            {/* Card 2 - Đào tạo từ xa */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '40px 30px',
              textAlign: 'center',
              border: '1px solid rgba(255,255,255,0.2)',
              transition: 'transform 0.3s ease, background-color 0.3s ease'
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
              }}
            >
              <div style={{
                width: '80px',
                height: '80px',
                margin: '0 auto 25px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem'
              }}>
                �
              </div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: 'white',
                marginBottom: '20px',
                margin: '0 0 20px 0'
              }}>
                Đào tạo từ xa
              </h3>
              <button style={{
                backgroundColor: 'transparent',
                border: '2px solid white',
                color: 'white',
                padding: '12px 25px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'white';
                  e.target.style.color = '#dc3545';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = 'white';
                }}
                onClick={() => navigate('/distancelearning')}
              >
                Tìm hiểu thêm
              </button>
            </div>

            {/* Card 3 - Đào tạo Liên kết quốc tế */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '40px 30px',
              textAlign: 'center',
              border: '1px solid rgba(255,255,255,0.2)',
              transition: 'transform 0.3s ease, background-color 0.3s ease'
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
              }}
            >
              <div style={{
                width: '80px',
                height: '80px',
                margin: '0 auto 25px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem'
              }}>
                🌍
              </div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: 'white',
                marginBottom: '20px',
                margin: '0 0 20px 0'
              }}>
                Đào tạo Liên kết quốc tế
              </h3>
              <button style={{
                backgroundColor: 'transparent',
                border: '2px solid white',
                color: 'white',
                padding: '12px 25px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'white';
                  e.target.style.color = '#dc3545';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = 'white';
                }}
                onClick={() => navigate('/internationaltraining')}
              >
                Tìm hiểu thêm
              </button>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-20%',
          width: '800px',
          height: '800px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          zIndex: 1
        }}></div>
      </section>

      {/* Admission Section */}
      <section className="admission-section" style={{
        backgroundColor: '#f8f9fa',
        padding: '100px 0',
        position: 'relative'
      }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div className="admission-flex-wrapper" style={{ display: 'flex', alignItems: 'flex-start', gap: '80px' }}>
            {/* Left side - Content */}
            <div className="admission-left" style={{ flex: 1 }}>
              <div style={{
                fontSize: '14px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginBottom: '20px',
                color: '#dc3545'
              }}>
                TUYỂN SINH
              </div>

              <h2 style={{
                fontSize: '3rem',
                fontWeight: 'bold',
                lineHeight: '1.2',
                marginBottom: '30px',
                margin: '0 0 30px 0',
                color: '#2c3e50'
              }}>
                Thông tin tuyển sinh
              </h2>

              <p style={{
                fontSize: '16px',
                lineHeight: '1.7',
                marginBottom: '40px',
                color: '#6c757d'
              }}>
                Các phương thức tuyển sinh, chính sách tuyển sinh, chính sách
                học bổng xét tuyển các hệ, chương trình đào tạo của Học viện sẽ
                được cung cấp đầy đủ, chi tiết và cập nhật nhất
              </p>

              <button style={{
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '15px 35px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#c82333';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#dc3545';
                  e.target.style.transform = 'translateY(0)';
                }}
                onClick={() => navigate('/admissionundergraduate')}
              >
                Tìm hiểu thêm
              </button>
            </div>

            {/* Right side - Admission Cards */}
            <div className="admission-right" style={{ flex: 1 }}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '30px'
              }}>
                {/* Card 1 - Tuyển sinh đại học */}
                <div style={{
                  backgroundColor: 'white',
                  borderRadius: '15px',
                  padding: '30px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  border: '1px solid #e9ecef',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'pointer'
                }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                  }}
                  onClick={() => navigate('/admissionundergraduate')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    {/* PTIT Logo */}
                    <div style={{
                      width: '80px',
                      height: '80px',
                      backgroundColor: '#dc3545',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '24px',
                      fontWeight: 'bold',
                      flexShrink: 0
                    }}>
                      PTIT
                    </div>

                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontSize: '1.4rem',
                        fontWeight: 'bold',
                        color: '#2c3e50',
                        marginBottom: '8px',
                        margin: '0 0 8px 0'
                      }}>
                        Tuyển sinh đại học
                      </h3>
                      <p style={{
                        fontSize: '14px',
                        color: '#6c757d',
                        margin: '0 0 15px 0',
                        lineHeight: '1.4'
                      }}>
                        Trải nghiệm học tập mang lại nền tảng rộng rãi và
                        kiến thức chuyên môn sâu
                      </p>
                      <div style={{
                        color: '#dc3545',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}>
                        Xem chi tiết →
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 2 - Tuyển sinh sau đại học */}
                <div style={{
                  backgroundColor: 'white',
                  borderRadius: '15px',
                  padding: '30px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  border: '1px solid #e9ecef',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'pointer'
                }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                  }}
                  onClick={() => navigate('/admissionpostgraduate')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    {/* PTIT Logo */}
                    <div style={{
                      width: '80px',
                      height: '80px',
                      backgroundColor: '#dc3545',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '24px',
                      fontWeight: 'bold',
                      flexShrink: 0
                    }}>
                      PTIT
                    </div>

                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontSize: '1.4rem',
                        fontWeight: 'bold',
                        color: '#2c3e50',
                        marginBottom: '8px',
                        margin: '0 0 8px 0'
                      }}>
                        Tuyển sinh sau đại học
                      </h3>
                      <p style={{
                        fontSize: '14px',
                        color: '#6c757d',
                        margin: '0 0 15px 0',
                        lineHeight: '1.4'
                      }}>
                        Cơ hội vượt trội để tham gia vào sự phát triển của
                        toàn bộ lĩnh vực kiến thức
                      </p>
                      <div style={{
                        color: '#dc3545',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}>
                        Xem chi tiết →
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Activities Section */}
      <section className="student-activities-section" style={{ backgroundColor: 'white', padding: '80px 0' }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="section-top-title" style={{
              color: '#dc3545',
              fontSize: '14px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '10px'
            }}>
              SINH VIÊN
            </div>
            <h2 className="section-main-title" style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              color: '#2c3e50',
              margin: '0'
            }}>
              Góc sinh viên
            </h2>
          </div>

          <div className="student-activities-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px',
            marginBottom: '40px'
          }}>
            {loadingStudentActivities ? (
              Array(4).fill(0).map((_, index) => (
                <article key={index} className="student-activity-card" style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}>
                  <div className="activity-image" style={{ position: 'relative', height: '200px' }}>
                    <div style={{
                      backgroundColor: '#f0f0f0',
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      Đang tải...
                    </div>
                  </div>
                  <div className="activity-content" style={{ padding: '20px' }}>
                    <div className="activity-date" style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '15px',
                      color: '#dc3545',
                      fontSize: '14px'
                    }}>
                      <span className="date-icon" style={{ marginRight: '8px' }}>📅</span>
                      <span>--/--/----</span>
                    </div>
                    <h3 className="activity-title" style={{
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      color: '#2c3e50',
                      lineHeight: '1.4',
                      margin: '0'
                    }}>
                      Đang tải hoạt động...
                    </h3>
                  </div>
                </article>
              ))
            ) : featuredStudentActivities && featuredStudentActivities.length > 0 ? (
              featuredStudentActivities.map((activity, index) => (
                <article
                  key={activity._id || index}
                  className="student-activity-card"
                  onClick={() => {
                    console.log('Navigate to student activity:', activity._id);
                    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                    setTimeout(() => {
                      navigate(`/tin-tuc/${activity._id}`);
                    }, 100);
                  }}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                  }}
                >
                  <div className="activity-image" style={{ position: 'relative', height: '200px' }}>
                    <img
                      src={getImageUrl(activity.imageUrl || activity.image || activity.thumbnail)}
                      alt={activity.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                      onError={(e) => {
                        e.target.src = "/images/trangchu.png";
                      }}
                    />
                    {/* Date badge overlay */}
                    <div style={{
                      position: 'absolute',
                      top: '15px',
                      right: '15px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      padding: '6px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      2025
                    </div>
                  </div>
                  <div className="activity-content" style={{ padding: '20px' }}>
                    <div className="activity-date" style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '15px',
                      color: '#dc3545',
                      fontSize: '14px'
                    }}>
                      <span className="date-icon" style={{ marginRight: '8px' }}>📅</span>
                      <span>
                        {activity.publishedDate ?
                          new Date(activity.publishedDate).toLocaleDateString('vi-VN') :
                          new Date(activity.createdAt || Date.now()).toLocaleDateString('vi-VN')
                        }
                      </span>
                    </div>
                    <h3 className="activity-title" style={{
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      color: '#2c3e50',
                      lineHeight: '1.4',
                      margin: '0',
                      display: '-webkit-box',
                      WebkitLineClamp: '2',
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {activity.title}
                    </h3>
                    <div style={{
                      color: '#dc3545',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      marginTop: '15px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}>
                      Xem chi tiết →
                    </div>
                  </div>
                </article>
              ))
            ) : (
              // No student activities available from API
              <div style={{
                gridColumn: '1 / -1',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '300px',
                backgroundColor: '#f8f9fa',
                borderRadius: '8px',
                border: '2px dashed #dee2e6'
              }}>
                <div style={{ textAlign: 'center', color: '#6c757d' }}>
                  <h3>Không có hoạt động sinh viên nào để hiển thị</h3>
                  <p>Vui lòng kiểm tra kết nối API hoặc thêm hoạt động sinh viên vào database</p>
                  <small>Debug: featuredStudentActivities.length = {featuredStudentActivities ? featuredStudentActivities.length : 0}</small>
                </div>
              </div>
            )}
          </div>

          {/* Xem thêm student activities button */}
          <div style={{
            display: 'flex',
            justifyContent: 'center'
          }}>
            <button
              className="see-more-activities-btn"
              onClick={() => navigate('/studentactivities')}
              style={{
                backgroundColor: '#dc3545',
                color: 'white',
                padding: '12px 30px',
                border: 'none',
                borderRadius: '5px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#c82333';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#dc3545';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Xem thêm
            </button>
          </div>
        </div>
      </section>

      {/* Announcements Section */}
      <section className="announcements-section" style={{ backgroundColor: '#f8f9fa', padding: '80px 0' }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="section-top-title" style={{
              color: '#dc3545',
              fontSize: '14px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '10px'
            }}>
              THÔNG TIN SINH VIÊN
            </div>
            <h2 className="section-main-title" style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              color: '#2c3e50',
              margin: '0'
            }}>
              Thông báo
            </h2>
          </div>

          <div className="announcement-flex-wrapper" style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
            {/* Left side - Main announcements grid (2 columns) */}
            <div className="announcement-left" style={{ flex: '2' }}>
              <div className="announcement-grid">
                {loadingAnnouncements ? (
                  Array(4).fill(0).map((_, index) => (
                    <article key={index} className="announcement-card" style={{
                      backgroundColor: 'white',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                    }}>
                      <div className="announcement-image" style={{ position: 'relative', height: '200px' }}>
                        <div style={{
                          backgroundColor: '#f0f0f0',
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          Đang tải...
                        </div>
                      </div>
                      <div className="announcement-content" style={{ padding: '20px' }}>
                        <div className="announcement-date" style={{
                          display: 'flex',
                          alignItems: 'center',
                          marginBottom: '15px',
                          color: '#dc3545',
                          fontSize: '14px'
                        }}>
                          <span className="date-icon" style={{ marginRight: '8px' }}>📅</span>
                          <span>--/--/----</span>
                        </div>
                        <h3 className="announcement-title" style={{
                          fontSize: '1.1rem',
                          fontWeight: 'bold',
                          color: '#2c3e50',
                          lineHeight: '1.4',
                          margin: '0'
                        }}>
                          Đang tải thông báo...
                        </h3>
                      </div>
                    </article>
                  ))
                ) : featuredAnnouncements && featuredAnnouncements.length > 0 ? (
                  featuredAnnouncements.slice(0, 4).map((announcement, index) => (
                    <article
                      key={announcement._id || index}
                      className="announcement-card"
                      onClick={() => {
                        console.log('Navigate to announcement:', announcement._id);
                        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                        setTimeout(() => {
                          navigate(`/tin-tuc/${announcement._id}`);
                        }, 100);
                      }}
                      style={{
                        backgroundColor: 'white',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        cursor: 'pointer'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-5px)';
                        e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                      }}
                    >
                      <div className="announcement-image" style={{ position: 'relative', height: '200px' }}>
                        <img
                          src={getImageUrl(announcement.imageUrl || announcement.image || announcement.thumbnail)}
                          alt={announcement.title}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                          }}
                          onError={(e) => {
                            e.target.src = "/images/trangchu.png";
                          }}
                        />
                        {/* Category badge overlay */}
                        <div style={{
                          position: 'absolute',
                          top: '15px',
                          left: '15px',
                          backgroundColor: '#dc3545',
                          color: 'white',
                          padding: '6px 12px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}>
                          THÔNG BÁO
                        </div>
                      </div>
                      <div className="announcement-content" style={{ padding: '20px' }}>
                        <div className="announcement-date" style={{
                          display: 'flex',
                          alignItems: 'center',
                          marginBottom: '15px',
                          color: '#dc3545',
                          fontSize: '14px'
                        }}>
                          <span className="date-icon" style={{ marginRight: '8px' }}>📅</span>
                          <span>
                            {announcement.publishedDate ?
                              new Date(announcement.publishedDate).toLocaleDateString('vi-VN') :
                              new Date(announcement.createdAt || Date.now()).toLocaleDateString('vi-VN')
                            }
                          </span>
                        </div>
                        <h3 className="announcement-title" style={{
                          fontSize: '1.1rem',
                          fontWeight: 'bold',
                          color: '#2c3e50',
                          lineHeight: '1.4',
                          margin: '0',
                          display: '-webkit-box',
                          WebkitLineClamp: '2',
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}>
                          {announcement.title}
                        </h3>
                      </div>
                    </article>
                  ))
                ) : (
                  // No announcements available from API
                  <div style={{
                    gridColumn: '1 / -1',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '300px',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    border: '2px dashed #dee2e6'
                  }}>
                    <div style={{ textAlign: 'center', color: '#6c757d' }}>
                      <h3>Không có thông báo nào để hiển thị</h3>
                      <p>Vui lòng kiểm tra kết nối API hoặc thêm thông báo vào database</p>
                      <small>Debug: featuredAnnouncements.length = {featuredAnnouncements ? featuredAnnouncements.length : 0}</small>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right side - Additional announcements list */}
            <div className="announcement-right" style={{ flex: '1' }}>
              <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '30px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{
                  fontSize: '1.3rem',
                  fontWeight: 'bold',
                  color: '#2c3e50',
                  marginBottom: '25px',
                  margin: '0 0 25px 0',
                  borderBottom: '2px solid #dc3545',
                  paddingBottom: '10px'
                }}>
                  Thông báo khác
                </h3>

                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px'
                }}>
                  {loadingAnnouncements ? (
                    Array(2).fill(0).map((_, index) => (
                      <div key={index} style={{
                        paddingBottom: '20px',
                        borderBottom: index < 1 ? '1px solid #e9ecef' : 'none'
                      }}>
                        <div style={{
                          color: '#6c757d',
                          fontSize: '14px',
                          marginBottom: '8px'
                        }}>
                          --/--/----
                        </div>
                        <div style={{
                          fontSize: '15px',
                          fontWeight: '500',
                          color: '#2c3e50',
                          lineHeight: '1.4'
                        }}>
                          Đang tải thông báo...
                        </div>
                      </div>
                    ))
                  ) : featuredAnnouncements && featuredAnnouncements.length > 4 ? (
                    featuredAnnouncements.slice(4, 6).map((announcement, index) => (
                      <div
                        key={announcement._id || index}
                        style={{
                          paddingBottom: '20px',
                          borderBottom: index < featuredAnnouncements.slice(4, 6).length - 1 ? '1px solid #e9ecef' : 'none',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                        onClick={() => {
                          window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                          setTimeout(() => {
                            navigate(`/tin-tuc/${announcement._id}`);
                          }, 100);
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#f8f9fa';
                          e.currentTarget.style.padding = '10px';
                          e.currentTarget.style.borderRadius = '8px';
                          e.currentTarget.style.marginLeft = '-10px';
                          e.currentTarget.style.marginRight = '-10px';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.padding = '0 0 20px 0';
                          e.currentTarget.style.borderRadius = '0';
                          e.currentTarget.style.marginLeft = '0';
                          e.currentTarget.style.marginRight = '0';
                        }}
                      >
                        <div style={{
                          color: '#dc3545',
                          fontSize: '14px',
                          marginBottom: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px'
                        }}>
                          <span>📅</span>
                          <span>
                            {announcement.publishedDate ?
                              new Date(announcement.publishedDate).toLocaleDateString('vi-VN') :
                              new Date(announcement.createdAt || Date.now()).toLocaleDateString('vi-VN')
                            }
                          </span>
                        </div>
                        <div style={{
                          fontSize: '15px',
                          fontWeight: '500',
                          color: '#2c3e50',
                          lineHeight: '1.4',
                          display: '-webkit-box',
                          WebkitLineClamp: '2',
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}>
                          {announcement.title}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div style={{ textAlign: 'center', color: '#6c757d', padding: '20px 0' }}>
                      <p>Không có thông báo bổ sung</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Xem thêm announcements button */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '50px'
          }}>
            <button
              className="see-more-announcements-btn"
              onClick={() => navigate('/announcements')}
              style={{
                backgroundColor: '#dc3545',
                color: 'white',
                padding: '12px 30px',
                border: 'none',
                borderRadius: '5px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#c82333';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#dc3545';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Xem thêm
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="section-top-title" style={{
              color: 'white',
              fontSize: '14px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '10px',
              opacity: '0.9'
            }}>
              KHOẢNH KHẮC PTIT
            </div>
            <h2 className="section-main-title" style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              color: 'white',
              margin: '0'
            }}>
              Hình ảnh Học viện
            </h2>
          </div>

          <div className="gallery-grid">
            {/* Image 1 - adc1.webp */}
            <div
              className="gallery-item"
              style={{
                position: 'relative',
                borderRadius: '12px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <img
                src="/images/adc1.webp"
                alt="PTIT Gallery 1"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
                onError={(e) => {
                  e.target.src = "/images/trangchu.png";
                }}
              />
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)',
                opacity: 0,
                transition: 'opacity 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = 1;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = 0;
                }}
              ></div>
            </div>

            {/* Image 2 - adc2.webp */}
            <div
              className="gallery-item"
              style={{
                position: 'relative',
                borderRadius: '12px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <img
                src="/images/adc2.webp"
                alt="PTIT Gallery 2"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
                onError={(e) => {
                  e.target.src = "/images/trangchu.png";
                }}
              />
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)',
                opacity: 0,
                transition: 'opacity 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = 1;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = 0;
                }}
              ></div>
            </div>

            {/* Image 3 - adc3.webp (Larger - spans 2 rows) */}
            <div
              className="gallery-item"
              style={{
                position: 'relative',
                borderRadius: '12px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <img
                src="/images/adc3.webp"
                alt="PTIT Gallery 3"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
                onError={(e) => {
                  e.target.src = "/images/trangchu.png";
                }}
              />
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)',
                opacity: 0,
                transition: 'opacity 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = 1;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = 0;
                }}
              ></div>
            </div>

            {/* Image 4 - adc4.jpg */}
            <div
              className="gallery-item"
              style={{
                position: 'relative',
                borderRadius: '12px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <img
                src="/images/adc4.jpg"
                alt="PTIT Gallery 4"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
                onError={(e) => {
                  e.target.src = "/images/trangchu.png";
                }}
              />
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)',
                opacity: 0,
                transition: 'opacity 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = 1;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = 0;
                }}
              ></div>
            </div>

            {/* Image 5 - adc5.jpg */}
            <div
              className="gallery-item"
              style={{
                position: 'relative',
                borderRadius: '12px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <img
                src="/images/adc5.jpg"
                alt="PTIT Gallery 5"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
                onError={(e) => {
                  e.target.src = "/images/trangchu.png";
                }}
              />
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)',
                opacity: 0,
                transition: 'opacity 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = 1;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = 0;
                }}
              ></div>
            </div>

            {/* Image 6 - adc6.webp - REMOVED */}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <PtitFooter />
    </div>
  );
};

export default PublicHomePage;
