import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import './StudentActivities.css';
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

const news = [
  {
    id: 1,
    image: '/images/sinhvien.jpg',
    date: '11/07/2025',
    title: 'Hội thảo phát triển Game PTIT 2025 “PGDC-PTIT Game Development…”',
  },
  {
    id: 2,
    image: '/images/sinhvien.jpg',
    date: '10/07/2025',
    title: 'Sinh viên PTIT vào vòng chung kết thế giới Cuộc thi MOS World Championship…',
  },
  {
    id: 3,
    image: '/images/sinhvien.jpg',
    date: '26/06/2025',
    title: 'Sinh viên TMĐT của PTIT hào hứng định vị thương hiệu cá nhân trên không gian số',
  },
  {
    id: 4,
    image: '/images/sinhvien.jpg',
    date: '05/06/2025',
    title: 'Tăng cường thu hút, phát hiện và bồi dưỡng tài năng trẻ trong sinh viên Học viện…',
  },
  {
    id: 5,
    image: '/images/sinhvien.jpg',
    date: '29/05/2025',
    title: 'Học viện PTIT phát động cuộc thi “1 vạn ý tưởng đổi mới sáng tạo”…',
  },
];

const StudentActivities = () => {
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
            <h1 className="sa-section-title">Tin tức</h1>
            <button className="sa-more-button">Tìm hiểu thêm</button>
          </div>

          <div className="sa-news-grid">
            {news.map((item) => (
              <div className="sa-news-card" key={item.id}>
                <img src={item.image} alt={item.title} className="sa-news-image" />
                <div className="sa-news-meta">
                  <span className="sa-news-date">📅 {item.date}</span>
                  <h3 className="sa-news-title">{item.title}</h3>
                </div>
              </div>
            ))}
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
