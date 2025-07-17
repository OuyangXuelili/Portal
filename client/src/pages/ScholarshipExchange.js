import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import './ScholarshipExchange.css';
const scholarships = [
  {
    id: 1,
    image: '/images/ptit-logo.png',
    date: '17/01/2025',
    title: 'Học bổng Samsung Semiconductor'
  },
  {
    id: 2,
    image: '/images/ptit-logo.png',
    date: '03/10/2024',
    title: 'Chương trình học bổng Activator Scholarship'
  },
  {
    id: 3,
    image: '/images/ptit-logo.png',
    date: '11/07/2024',
    title: 'AI SUMMER SCHOOL 2024 – JAIST x PTIT‘s collaboration event'
  },
  {
    id: 4,
    image: '/images/ptit-logo.png',
    date: '31/05/2024',
    title: 'Mở đăng ký Khóa đào tạo Tiếng Hàn tại PTIT 2024'
  },
  {
    id: 5,
    image: '/images/ptit-logo.png',
    date: '22/05/2024',
    title: 'HỌC BỔNG NGHIÊN CỨU SINH FULBRIGHT NGÀNH KHOA HỌC CÔNG NGHỆ NĂM HỌC 2025'
  },
  {
    id: 6,
    image: '/images/ptit-logo.png',
    date: '21/05/2024',
    title: 'Tài trợ 100% chi phí – Chương trình hợp tác kinh tế kỹ thuật Ấn Độ (ITEC)'
  }
];

const ScholarshipExchange = () => {
  return (
    <div className="scholarship-exchange">
      <TopBar />
      <PtitHeader />

       <main className="main-content">
        <div className="container">
          <h1 className="section-title">Thông báo học bổng</h1>
          <div className="scholarship-grid">
  {scholarships.map((item) => (
            <div className="scholarship-card" key={item.id}>
              <div className="scholarship-image-wrapper">
                <img src={item.image} alt={item.title} className="scholarship-image" />
                <div className="scholarship-date">{item.date}</div>
              </div>
              <p className="scholarship-title">{item.title}</p>
            </div>
          ))}
        </div>

        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default ScholarshipExchange;
