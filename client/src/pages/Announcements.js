import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import './Announcements.css';
import HeroBanner from '../components/HeroBanner';

const Announcements = () => {
  return (
    <div className="announcements">
      <TopBar />
      <PtitHeader />
      <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Thông báo"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Tin tức & Sự kiện &gt; Thông báo</>}
      />
      <main className="main-content">
        <div className="container">
        
          <div className="announcement-list">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="announcement-item">
                <div className="announcement-date">05/07/2024</div>
                <h2 className="announcement-title">
                  <a href="#">THÔNG BÁO về việc triển khai Kế hoạch tốt nghiệp học kỳ 2 năm học 2023–2024</a>
                </h2>
                <p className="announcement-excerpt">
                  Học viện Công nghệ Bưu chính Viễn thông thông báo kế hoạch tốt nghiệp cho sinh viên đủ điều kiện xét tốt nghiệp đợt tháng 7.
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default Announcements;
