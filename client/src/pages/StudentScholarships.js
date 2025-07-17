import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import './StudentScholarships.css';
import HeroBanner from '../components/HeroBanner';

const scholarships = [
  {
    id: 1,
    image: '/images/thongbao.png',
    date: '25/03/2025',
    title: 'Thông báo về chương trình trao đổi sinh viên giữa Học viện với Đại học Bradford, Vương quốc Anh…',
    link: '#',
  },
  {
    id: 2,
    image: '/images/thongbao.png',
    date: '04/10/2024',
    title: 'Thông báo chương trình học bổng Activator Scholarship của BGSW Vietnam',
    link: '#',
  },
  {
    id: 3,
    image: '/images/thongbao.png',
    date: '03/10/2024',
    title: 'Thông báo chương trình Học bổng tìm kiếm tài năng nghiên cứu “Viettel Research Excellence…”',
    link: '#',
  },
  {
    id: 4,
    image: '/images/thongbao.png',
    date: '16/08/2024',
    title: 'PTIT thêm đối tượng được hưởng học bổng 100% học phí',
    link: '#',
  },
  {
    id: 5,
    image: '/images/thongbao.png',
    date: '12/07/2024',
    title: '06 sinh viên PTIT trúng tuyển học bổng thực tập tốt nghiệp tại CHLB Đức',
    link: '#',
  },
  {
    id: 6,
    image: '/images/thongbao.png',
    date: '08/07/2024',
    title: 'Thông báo chương trình học bổng APT – Hàn Quốc',
    link: '#',
  },
  {
    id: 7,
    image: '/images/thongbao.png',
    date: '24/06/2024',
    title: 'PTIT chi gần 17 tỷ học bổng khuyến học học kỳ 1',
    link: '#',
  },
  {
    id: 8,
    image: '/images/thongbao.png',
    date: '18/06/2024',
    title: 'Kết luận Hội đồng xét học bổng sinh viên hệ ĐH chính quy',
    link: '#',
  },
  {
    id: 9,
    image: '/images/thongbao.png',
    date: '13/06/2024',
    title: 'PTIT trao học bổng đặc biệt lên đến 500 triệu đồng',
    link: '#',
  },
];

const StudentScholarships = () => {
  return (
    <div className="student-scholarships">
      <TopBar />
      <PtitHeader />
      <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Học bổng Sinh viên"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Sinh Viên &gt; Học bổng Sinh viên</>}
      />
      
      <main className="ss-main-content">
          <div className="ss-container">
            <h2 className="ss-section-title">Danh sách học bổng</h2>

            <div className="ss-scholarship-grid">
              {scholarships.map((item) => (
                <div className="ss-card" key={item.id}>
                  <img src={item.image} alt={item.title} className="ss-card-image" />

                  <div className="ss-card-meta">
                    <div className="ss-card-tags">
                      <span className="ss-tag">🏷️ Học bổng</span>
                      <span className="ss-date">📅 {item.date}</span>
                    </div>
                    <h3 className="ss-card-title">{item.title}</h3>
                    <a href={item.link} className="ss-card-link">Xem chi tiết →</a>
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

export default StudentScholarships;
