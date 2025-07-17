import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import HeroBanner from '../components/HeroBanner';
import './AdmissionPostgraduate.css'; 
const gradAnnouncements = [
    {
      img: '/images/thongbao.png',
      date: '24/06/2025',
      title: 'THÔNG BÁO KẾT QUẢ XÉT TUYỂN VÀ QUYẾT ĐỊNH TRÚNG TUYỂN TRÌNH ĐỘ THẠC SĨ ĐỢT 1 NĂM 2025',
    },
    {
      img: '/images/thongbao.png',
      date: '27/02/2025',
      title: 'Thông báo tuyển sinh trình độ Tiến sĩ đợt 1 năm 2025',
    },
    {
      img: '/images/thongbao.png',
      date: '27/02/2025',
      title: 'Thông báo tuyển sinh trình độ Thạc sĩ đợt 1 năm 2025',
    },
    {
      img: '/images/thongbao.png',
      date: '05/01/2025',
      title: 'Quyết định công nhận học viên Cao học đợt 2 năm 2024',
    },
    {
      img: '/images/thongbao.png',
      date: '02/01/2025',
      title: 'Quyết định về việc Công nhận nghiên cứu sinh đợt 2 năm 2024',
    },
    {
      img: '/images/thongbao.png',
      date: '23/12/2024',
      title: 'Quyết định về việc Phê duyệt danh sách trúng tuyển trình độ sau đại học',
    },
  ];
const AdmissionPostgraduate = () => {
  return (
    <div className="admission-postgraduate">
      <TopBar />
      <PtitHeader />
      <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Tuyển sinh sau đại học"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Thông báo &gt; Tuyển sinh sau đại học</>}
      />
      <main className="main-content">
        <div className="container">
        
          <div className="announcement-grid">
            {gradAnnouncements.map((item, index) => (
              <div className="announcement-card" key={index}>
                <img src={item.img} alt={`announcement-${index}`} className="announcement-image" />
                <div className="announcement-info">
                  <span className="announcement-date">📅 {item.date}</span>
                  <h3 className="announcement-title">{item.title}</h3>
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

export default AdmissionPostgraduate;
