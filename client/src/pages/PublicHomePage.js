import { useEffect, useState } from 'react';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import TopBar from '../components/TopBar';
import './PublicHomePage.css';

const PublicHomePage = () => {
  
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
            <article className="featured-news-card">
              <div className="featured-news-image">
                <img 
                  src="https://picsum.photos/400/250?random=1"
                  alt="PTIT trao tặng học bổng Tài năng trị giá 500 triệu cho các thí sinh tuyển thẳng"
                />
              </div>
              <div className="featured-news-content">
                <div className="featured-news-date">
                  <span className="date-icon">📅</span>
                  <span>11/07/2025</span>
                </div>
                <h3 className="featured-news-title">PTIT trao tặng học bổng Tài năng trị giá 500 triệu cho các thí sinh tuyển thẳng</h3>
              </div>
            </article>

            <article className="featured-news-card">
              <div className="featured-news-image">
                <img 
                  src="https://picsum.photos/400/250?random=2"
                  alt="PTIT chuyển giao hệ thống Đại học số cho Trường Đại học Vinh"
                />
              </div>
              <div className="featured-news-content">
                <div className="featured-news-date">
                  <span className="date-icon">📅</span>
                  <span>10/07/2025</span>
                </div>
                <h3 className="featured-news-title">PTIT chuyển giao hệ thống Đại học số cho Trường Đại học Vinh</h3>
              </div>
            </article>

            <article className="featured-news-card">
              <div className="featured-news-image">
                <img 
                  src="https://picsum.photos/400/250?random=3"
                  alt="Học viện Công nghệ Bưu chính Viễn thông tổ chức Hội nghị sơ kết công tác 6 tháng đầu năm 2025"
                />
              </div>
              <div className="featured-news-content">
                <div className="featured-news-date">
                  <span className="date-icon">📅</span>
                  <span>09/07/2025</span>
                </div>
                <h3 className="featured-news-title">Học viện Công nghệ Bưu chính Viễn thông tổ chức Hội nghị sơ kết công tác 6 tháng đầu năm 2025</h3>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <PtitFooter />
    </div>
  );
};

export default PublicHomePage;
