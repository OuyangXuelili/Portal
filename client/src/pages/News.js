
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import TopBar from '../components/TopBar';
import './UniversityOverview.css';
import HeroBanner from '../components/HeroBanner';
import './News.css';


const dummyData = [
  {
    id: 1,
    image: '/images/thongbao.png',
    date: '14/07/2025',
    category: 'Tin Tức',
    title: 'Thông báo về việc đăng ký nguyện vọng xét tuyển đại học chính quy trên hệ thống hỗ trợ...',
  },
  {
    id: 2,
    image: '/images/thongbao.png',
    date: '14/07/2025',
    category: 'Tin Tức',
    title: 'Công đoàn Học viện Công nghệ Bưu chính Viễn thông tổ chức hành trình tri ân tại Hà Giang',
  },
  // ... thêm các mục khác theo cùng định dạng
];
const UniversityOverview = () => {
  

  return (
    <div className="university-overview">
      <TopBar />
      <PtitHeader />

      {/* Breadcrumb */}
      <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Tin Tức"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Tin tức & Sự kiện &gt; Tin Tức</>}
      />
    
      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          <div className="news-container">
            <div className="news-filters">
              <input type="text" placeholder="Nhập thông tin tìm kiếm" />
              <select>
                <option>Sắp xếp theo...</option>
              </select>
              <button>Tìm kiếm</button>
            </div>

      <div className="news-grid">
        {dummyData.map((news) => (
          <div key={news.id} className="news-card">
            <img src={news.image} alt={news.title} />
            <div className="news-meta">
              <span className="category">📌 {news.category}</span>
              <span className="date">📅 {news.date}</span>
            </div>
            <h3 className="title">{news.title}</h3>
            <a href="#" className="read-more">Xem chi tiết →</a>
          </div>
        ))}
      </div>
    </div>
        
        </div>
      </main>

      {/* Footer Section */}
       <PtitFooter />
    </div>
  );
};

export default UniversityOverview;
