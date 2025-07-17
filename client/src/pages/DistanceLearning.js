import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import './DistanceLearning.css'; // Import CSS riêng
import HeroBanner from '../components/HeroBanner';

const DistanceLearning = () => {
  return (
    <div className="distance-learning">
      <TopBar />
      <PtitHeader />
      <HeroBanner
              backgroundImage="/images/thuvienptit.png"
              title="Đào tạo từ xa"
              breadcrumb={<><span className="home-icon">🏠</span> &gt; Chương trình đào tạo &gt; Đào tạo từ xa</>}
        />
      <main className="main-content">
        <div className="container">
          <section className="intro">
              <div className="intro-header">
                <img src="/images/ptit-logo.png" alt="PTIT Logo" className="logo" />
                <img src="/images/pttc1.jpg" alt="PTTC1 Logo" className="logo" />
                <div className="intro-text">
                  <h1>Học viện Công nghệ Bưu chính Viễn thông</h1>
                  <h2>Hệ đại học từ xa</h2>
                  <p>
                    Trung tâm đào tạo Bưu chính Viễn thông đi đầu trong việc xây dựng và triển khai đào tạo về Công nghệ mới trên môi trường số,
                    hợp tác đào tạo chứng chỉ nghề nghiệp với nhiều đối tác quốc tế.
                  </p>
                  <button className="intro-btn">Xem thêm</button>
                </div>
              </div>

              <div className="intro-benefits">
                <div className="benefit-box">
                  <div className="icon">➤</div>
                  <h3>Học tập trực tuyến linh hoạt</h3>
                  <p>
                    Học mọi lúc mọi nơi, kết nối không giới hạn. Bứt phá giới hạn bản thân, khai phá tiềm năng tri thức.
                  </p>
                </div>

                <div className="benefit-box">
                  <div className="icon">➤</div>
                  <h3>Chương trình đào tạo</h3>
                  <p>
                    Chương trình đào tạo cập nhật liên tục, đảm bảo học viên luôn được tiếp cận với những công nghệ tiên tiến và mới nhất.
                  </p>
                </div>

                <div className="benefit-box">
                  <div className="icon">➤</div>
                  <h3>Đội ngũ hỗ trợ giàu kinh nghiệm</h3>
                  <p>
                    Trải nghiệm môi trường học tập được hỗ trợ tận tâm từ giảng viên, giáo viên chủ nhiệm, cố vấn học tập và chuyên gia kỹ thuật.
                  </p>
                </div>
              </div>
            </section>
            
    </div>
                <section className="highlights">
            <h2 className="highlights-title">Những con số nổi bật</h2>
            <div className="highlight-stats">
              <div className="stat-box">
                <div className="stat-value">30.000+</div>
                <div className="stat-label">Sinh viên đã tốt nghiệp</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">30.000+</div>
                <div className="stat-label">Sinh viên đã học</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">92%</div>
                <div className="stat-label">Tỉ lệ việc làm sau tốt nghiệp</div>
              </div>
            </div>
          </section>
        <div className="container">
          <section className="quick-access">
            <h2 className="quick-access-title">Truy cập nhanh</h2>
            <div className="access-grid">
              <div className="access-item">
                <img src="/images/vaolop.png" alt="Vào lớp học" className="access-icon" />
                <h3 className="access-heading">Vào lớp học</h3>
                <p>Truy cập vào hệ thống học tập trực tuyến</p>
                <a href="#" className="access-link">Truy cập →</a>
              </div>

              <div className="access-item">
                <img src="/images/qldt.png" alt="Quản lý đào tạo" className="access-icon" />
                <h3 className="access-heading">Quản lý đào tạo</h3>
                <p>Truy cập vào hệ thống quản lý đào tạo, quản lý thời khoá biểu, lịch học, điểm thi</p>
                <a href="#" className="access-link">Truy cập →</a>
              </div>

              <div className="access-item">
                <img src="/images/thuvien.png" alt="Thư viện số" className="access-icon" />
                <h3 className="access-heading">Thư viện số</h3>
                <p>Truy cập vào thư viện để tìm kiếm và tham khảo học liệu</p>
                <a href="#" className="access-link">Truy cập →</a>
              </div>
            </div>
  
          </section>

  </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default DistanceLearning;
