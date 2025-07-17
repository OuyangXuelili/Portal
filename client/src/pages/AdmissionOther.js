import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import HeroBanner from '../components/HeroBanner';
import './AdmissionOther.css';
const announcements = [
  {
    img: "/images/thongbao.png",
    date: "23/06/2025",
    title: "Thông báo điểm chuẩn xét trúng tuyển và Quyết định phê duyệt kết quả",
  },
  {
    img: "/images/thongbao.png",
    date: "03/06/2025",
    title: "THÔNG BÁO TUYỂN SINH VỪA LÀM VỪA HỌC TRÌNH ĐỘ ĐẠI HỌC",
  },
  {
    img: "/images/thongbao.png",
    date: "30/05/2025",
    title: "THÔNG TIN TUYỂN SINH NĂM 2025 (Hình thức đào tạo: Đại học theo hình thức giáo dục từ xa)",
  },
  {
    img: "/images/thongbao.png",
    date: "29/05/2025",
    title: "THÔNG TIN TUYỂN SINH NĂM 2025 (Hình thức đào tạo: Vừa làm vừa học)",
  },
  {
    img: "/images/thongbao.png",
    date: "15/04/2025",
    title: "Thông báo điểm chuẩn xét trúng tuyển Đại học theo hình thức VLVH đợt 1",
  },
  {
    img: "/images/thongbao.png",
    date: "23/01/2025",
    title: "THÔNG BÁO TUYỂN SINH ĐÀO TẠO TỪ XA TRÌNH ĐỘ ĐẠI HỌC",
  },
];

const AdmissionOther = () => {
  return (
    <div className="admission-other">
      <TopBar />
      <PtitHeader />
      <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Tuyển sinh khác"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Thông báo &gt; Tuyển sinh khác</>}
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

export default AdmissionOther;
