import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import './StudentSupport.css';
import HeroBanner from '../components/HeroBanner';

const supportPosts = [
  {
    id: 1,
    image: '/images/thongbao.png',
    category: 'Giáo vụ',
    date: '16/05/2025',
    title: 'Kết quả cuộc thi tìm hiểu Nghị Quyết 57 chủ đề “Tuổi trẻ PTIT với Khát vọng 2045”',
    link: '#',
  },
  {
    id: 2,
    image: '/images/thongbao.png',
    category: 'Giáo vụ',
    date: '12/05/2025',
    title: 'Thông báo cuộc thi LG Dream Code 2025',
    link: '#',
  },
  {
    id: 3,
    image: '/images/thongbao.png',
    category: 'Giáo vụ',
    date: '06/05/2025',
    title: 'V/v mua BHYT (đợt cuối) cho sinh viên hệ ĐH chính quy năm 2025',
    link: '#',
  },
  {
    id: 4,
    image: '/images/thongbao.png',
    category: 'Giáo vụ',
    date: '05/05/2025',
    title: 'SAMSUNG R&D tuyển dụng thực tập sinh 2025',
    link: '#',
  },
  {
    id: 5,
    image: '/images/thongbao.png',
    category: 'Giáo vụ',
    date: '29/04/2025',
    title: 'Vietcombank cấp học bổng tài trợ cho sinh viên PTIT',
    link: '#',
  },
  {
    id: 6,
    image: '/images/thongbao.png',
    category: 'Thông báo sinh viên',
    date: '15/04/2025',
    title: 'Samsung SRV Hà Nội thông báo tuyển dụng thực tập',
    link: '#',
  },
  {
    id: 7,
    image: '/images/thongbao.png',
    category: 'Thông báo sinh viên',
    date: '02/04/2025',
    title: 'PTIT phát động cuộc thi Tuổi trẻ với Nghị quyết 57',
    link: '#',
  },
];

const StudentSupport = () => {
  return (
    <div className="student-support">
      <TopBar />
      <PtitHeader />
      <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Hỗ trợ Sinh viên"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Sinh Viên &gt; Hỗ trợ Sinh viên</>  }
      />
      <main className="ssup-main-content">
  <div className="ssup-container">
    <h2 className="ssup-section-title">Thông báo hỗ trợ sinh viên</h2>

    <div className="ssup-grid">
      {supportPosts.map((item) => (
        <div className="ssup-card" key={item.id}>
          <img src={item.image} alt={item.title} className="ssup-image" />

          <div className="ssup-meta">
            <div className="ssup-tags">
              <span className="ssup-tag">🏷️ {item.category}</span>
              <span className="ssup-date">📅 {item.date}</span>
            </div>
            <h3 className="ssup-title">{item.title}</h3>
            <a href={item.link} className="ssup-link">Xem chi tiết →</a>
          </div>
        </div>
      ))}
    </div>
  </div>
</main>


      <PtitFooter />
    </div>
  );
};

export default StudentSupport;
