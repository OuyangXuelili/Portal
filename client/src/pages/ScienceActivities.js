import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import HeroBanner from '../components/HeroBanner';
import './ScienceActivities.css';
const newsList = [
  {
    id: 1,
    image: "/images/ptit-logo.png",
    day: 12,
    month: "Tháng năm",
    category: "Cấp nhà nước",
    title: "Danh mục đề tài cấp Nhà nước giai đoạn 2019 – 2024",
  },
  {
    id: 2,
    image: "/images/ptit-logo.png",
    day: 5,
    month: "Tháng hai",
    category: "Cấp nhà nước",
    title: "Danh mục Chương trình Khoa học và Công nghệ cấp Quốc gia",
  },
  // Thêm tin tức khác tại đây...
];
const ScienceActivities = () => {
  return (
    <div className="science-activities">
      <TopBar />
      <PtitHeader />
      <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Hoạt động Khoa học"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Khoa học công nghệ</>} 
      />
      <main className="main-content">
        <div className="container">
          <div className="news-filters">
            <input type="text" placeholder="Nhập thông tin tìm kiếm" />
            <select>
              <option>Sắp xếp theo...</option>
            </select>
            <button>Tìm kiếm</button>
          </div>
          <div className="news-grid">
            {newsList.map((news, index) => (
              <div key={index} className="news-card">
                <img src={news.image} alt={news.title} className="news-image" />
                <p className="news-date">📅 {news.date}</p>
                <h3 className="news-title">{news.title}</h3>
                <a href="#" className="read-more">Xem chi tiết →</a>
              </div>
            ))}
          </div>
        </div>
      </main>
      <PtitFooter />
    </div>
  );
};

export default ScienceActivities;
