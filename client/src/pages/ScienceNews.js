import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import './ScienceNews.css';
import HeroBanner from '../components/HeroBanner';
const newsList = [
  {
    date: "16/05/2025",
    title: "Giải Nhất Cuộc thi P-Innovation 2025 gọi tên CoGen: Nền tảng cung cấp kiến thức về giáo dục giới tính",
    image: "/images/thongbao.png",
  },
  {
    date: "27/03/2025",
    title: "Tổ chức thành công sự kiện giới thiệu về NotebookLM – Trợ lý nghiên cứu AI cá nhân hóa tại Học viện",
    image: "/images/thongbao.png",
  },
  {
    date: "18/11/2024",
    title: "PTIT tổ chức Hội nghị Khoa học sinh viên lần thứ 16",
    image: "/images/thongbao.png",
  },
  {
    date: "11/10/2024",
    title: "PTIT tham gia triển lãm KHCN nhân ngày Chuyển đổi số năm 2024 của Tỉnh Bắc Giang",
    image: "/images/thongbao.png",
  },
  {
    date: "03/10/2024",
    title: "Chương trình học bổng Activator Scholarship",
    image: "/images/thongbao.png",
  },
  {
    date: "02/10/2024",
    title: "PTIT tham gia sự kiện “Kết nối công nghệ và Đổi mới sáng tạo Việt Nam 2024” (Techconnect and Innovation Vietnam)",
    image: "/images/thongbao.png",
  },
];
const ScienceNews = () => {
  return (
    <div className="science-news">
      <TopBar />
      <PtitHeader />
      <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Tin Tức"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Khoa học công nghệ &gt; Tin Tức</>}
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

export default ScienceNews;
