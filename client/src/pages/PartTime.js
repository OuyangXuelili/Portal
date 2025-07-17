import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import './PartTime.css'; // Assuming you have a CSS file for styling



const PartTime = () => {
  return (
    <div className="part-time">
      <TopBar />
      <PtitHeader />
      <section
            className="slide-banner"
            style={{
              backgroundImage: `url('https://dddn.1cdn.vn/thumbs/1200x630/2025/04/29/vien-kinh-te-buu-dien-50-nam-3.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="slide-overlay">
              <div className="slide-content">
                <h2 className="slide-title">VIỆN KINH TẾ BƯU ĐIỆN</h2>
                <p className="slide-desc">
                  Viện Kinh tế Bưu điện trải qua gần 50 năm xây dựng và trưởng thành, Viện Kinh tế Bưu điện tự hào đã có những đóng góp tích cực cho sự nghiệp phát triển của ngành Bưu điện trở thành đơn vị nghiên cứu hàng đầu trong lĩnh vực kinh tế Bưu chính Viễn thông, nay là ngành Thông tin và Truyền thông và đang từng bước khẳng định vị trí của mình trong hoạt động đào tạo của Học viện.
                </p>
                <a href="#" className="slide-button">Xem thêm →</a>
              </div>
            </div>
          </section>

          <section className="statistics-section">
                <div className="stat-boxes">
                  <div className="stat-box">
                    <i className="fas fa-user-graduate stat-icon"></i>
                    <h3>96%</h3>
                    <p>Sinh viên có việc làm</p>
                  </div>
                  <div className="stat-box">
                    <i className="fas fa-map-marker-alt stat-icon"></i>
                    <h3>100%</h3>
                    <p>Thực tập tại doanh nghiệp</p>
                  </div>
                  <div className="stat-box">
                    <i className="fas fa-thumbs-up stat-icon"></i>
                    <h3>TOP 10</h3>
                    <p>Trường đại học tốt nhất</p>
                  </div>
                  <div className="stat-box">
                    <i className="fas fa-user-graduate stat-icon"></i>
                    <h3>68+ năm</h3>
                    <p>Đào tạo phát triển</p>
                  </div>
                </div>
              </section>
      
        <section className="training-section">
          <h2 className="training-title">ĐÀO TẠO</h2>
          <p className="training-description">
            Chương trình đào tạo được thiết kế đa dạng, từ bậc đại học chính quy, vừa làm vừa học,
            đến các khóa đào tạo ngắn hạn, đáp ứng nhu cầu học tập và phát triển kỹ năng chuyên môn.
            Với sự hỗ trợ từ đội ngũ giảng viên giàu kinh nghiệm, chương trình đảm bảo mang đến kiến thức thực tiễn
            và cơ hội phát triển nghề nghiệp vượt trội.
          </p>
          <div className="training-cards">
            <div className="training-card">
              <img src="/images/marketing.png" alt="Marketing" />
              <h3>ĐẠI HỌC CHÍNH QUY</h3>
              <ul>
                <li>Marketing hệ đại trà</li>
                <li>Marketing CLC – Digital Marketing</li>
                <li>Quan hệ công chúng</li>
              </ul>
              <a href="#">XEM THÊM →</a>
            </div>

            <div className="training-card">
              <img src="/images/sinhvien.jpg" alt="PTIT Students" />
              <h3>ĐẠI HỌC VỪA LÀM VỪA HỌC</h3>
              <ul>
                <li>Công nghệ thông tin</li>
                <li>Quản trị kinh doanh</li>
                <li>Điện tử viễn thông</li>
              </ul>
              <a href="#">XEM THÊM →</a>
            </div>

            <div className="training-card">
              <img src="/images/kynang.jpg" alt="Seminar" />
              <h3>ĐÀO TẠO NGẮN HẠN</h3>
              <ul>
                <li>Marketing & Sales</li>
                <li>Phát triển kỹ năng mềm</li>
                <li>Kỹ năng nghề</li>
              </ul>
              <a href="#">XEM THÊM →</a>
            </div>
          </div>
        </section>

      <PtitFooter />
    </div>
  );
};

export default PartTime;
