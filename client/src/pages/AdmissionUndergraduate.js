import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import HeroBanner from '../components/HeroBanner';
import './AdmissionUndergraduate.css'; 
const announcements = [
    {
      img: '/images/thongbao.png',
      date: '14/07/2025',
      title: 'THÔNG BÁO Về việc Đăng ký nguyện vọng xét tuyển đại học chính quy',
    },
    {
      img: '/images/thongbao.png',
      date: '09/07/2025',
      title: 'Thông báo Kết quả xét tuyển thẳng và UTXT vào Đại học chính quy năm 2025',
    },
    {
      img: '/images/thongbao.png',
      date: '30/06/2025',
      title: 'Về việc điều chỉnh thời gian đăng ký thông tin xét tuyển trực tuyến',
    },
    {
      img: '/images/thongbao.png',
      date: '24/06/2025',
      title: 'Thông báo Về việc Sửa đổi, bổ sung một số nội dung của Đề án tuyển sinh',
    },
    {
      img: '/images/thongbao.png',
      date: '06/06/2025',
      title: 'THÔNG BÁO VỀ VIỆC MỞ HỆ THỐNG ĐĂNG KÝ THÔNG TIN XÉT TUYỂN',
    },
    {
      img: '/images/thongbao.png',
      date: '04/06/2025',
      title: 'THÔNG BÁO XÉT TUYỂN THẲNG VÀ ƯU TIÊN XÉT TUYỂN VÀO ĐẠI HỌC',
    },
  ];
const AdmissionUndergraduate = () => {
  return (
    <div className="admission-undergraduate">
      <TopBar />
      <PtitHeader />
      <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Tuyển sinh đại học"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Thông báo &gt; Tuyển sinh đại học</>}
      />
      <main className="main-content">
        <div className="container">

          <div className="announcement-grid">
            {announcements.map((item, index) => (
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

export default AdmissionUndergraduate;
