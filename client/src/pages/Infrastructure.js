import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import MainNav from '../components/MainNav';
import './Infrastructure.css';

const Infrastructure = () => {
  const { user, logout } = useAuth();

  return (
    <div className="infrastructure">
      {/* Top Bar (Red) */}
      <div className="top-bar">
        <div className="top-bar-container">
          <div className="language-selector">
            <a href="#" className="active">VI</a>
            <a href="#">EN</a>
            <span className="separator">•</span>
            <a href="#" className="social-icon"><img src="/images/facebook.png" alt="Facebook" /></a>
            <a href="#" className="social-icon"><img src="/images/youtube.png" alt="YouTube" /></a>
          </div>
          <div className="user-login">
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="admin-name">Xin chào, {user.fullName || user.email}</span>
                <Link to="/admin" className="login-link">Quản trị</Link>
                <button 
                  onClick={logout} 
                  className="login-link" 
                  style={{ background: 'transparent', border: '1px solid #ffd700', cursor: 'pointer' }}
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <Link to="/login" className="login-link">Đăng nhập</Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Header (White) */}
      <header className="white-header">
        <div className="header-container">
          <div className="header-left">
            <img src="/images/ptit-logo.png" alt="PTIT Logo" className="ptit-logo" />
            <div className="logo-text">
              <h1>HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG</h1>
              <p>Posts and Telecommunications Institute of Technology</p>
            </div>
          </div>
          <div className="header-right">
            <MainNav />
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <Link to="/">Trang chủ</Link> &gt; <span>Cơ sở vật chất</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Page Header */}
          <div className="page-header">
            <h1 className="page-title">Cơ sở vật chất</h1>
            <p className="page-subtitle">Hệ thống cơ sở vật chất hiện đại phục vụ đào tạo và nghiên cứu</p>
          </div>

          {/* Infrastructure Overview */}
          <div className="content-section">
            <div className="infrastructure-overview">
              <div className="overview-image">
                <img src="/images/csvc.png" alt="Cơ sở vật chất PTIT" className="csvc-image" />
              </div>
              <h2>Tổng quan cơ sở vật chất</h2>
              <p>
                Học viện Công nghệ Bưu chính Viễn thông sở hữu hệ thống cơ sở vật chất hiện đại, đáp ứng đầy đủ 
                nhu cầu đào tạo, nghiên cứu khoa học và hoạt động sinh hoạt của sinh viên, giảng viên.
              </p>
            </div>
          </div>

          {/* Infrastructure Categories */}
          <div className="infrastructure-grid">
            {/* Academic Buildings */}
            <div className="infrastructure-item">
              <div className="infrastructure-card">
                <div className="card-icon">🏢</div>
                <h3>Tòa nhà học tập</h3>
                <p>
                  Hệ thống các tòa nhà học tập hiện đại với kiến trúc đẹp mắt, được trang bị đầy đủ 
                  phòng học, phòng thí nghiệm và các tiện ích phục vụ giảng dạy.
                </p>
                <ul>
                  <li>Tòa nhà A: 12 tầng, 80 phòng học</li>
                  <li>Tòa nhà B: 10 tầng, 60 phòng học</li>
                  <li>Tòa nhà C: 8 tầng, 40 phòng học</li>
                </ul>
              </div>
            </div>

            {/* Laboratories */}
            <div className="infrastructure-item">
              <div className="infrastructure-card">
                <div className="card-icon">🔬</div>
                <h3>Phòng thí nghiệm</h3>
                <p>
                  Hệ thống phòng thí nghiệm chuyên ngành được trang bị thiết bị hiện đại, 
                  đáp ứng nhu cầu thực hành và nghiên cứu.
                </p>
                <ul>
                  <li>40+ phòng thí nghiệm chuyên ngành</li>
                  <li>Lab Điện tử - Viễn thông</li>
                  <li>Lab Công nghệ thông tin</li>
                  <li>Lab Khoa học máy tính</li>
                </ul>
              </div>
            </div>

            {/* Library */}
            <div className="infrastructure-item">
              <div className="infrastructure-card">
                <div className="card-icon">📚</div>
                <h3>Thư viện</h3>
                <p>
                  Thư viện hiện đại với hệ thống sách, tài liệu phong phú và không gian học tập 
                  thoải mái cho sinh viên.
                </p>
                <ul>
                  <li>Diện tích: 3,000 m²</li>
                  <li>500+ chỗ ngồi đọc sách</li>
                  <li>100,000+ đầu sách</li>
                  <li>Hệ thống thư viện số</li>
                </ul>
              </div>
            </div>

            {/* Student Dormitory */}
            <div className="infrastructure-item">
              <div className="infrastructure-card">
                <div className="card-icon">🏠</div>
                <h3>Ký túc xá sinh viên</h3>
                <p>
                  Hệ thống ký túc xá hiện đại, an toàn, tạo môi trường sinh hoạt tốt cho sinh viên 
                  xa nhà.
                </p>
                <ul>
                  <li>8 tòa ký túc xá</li>
                  <li>2,000+ chỗ ở</li>
                  <li>Đầy đủ tiện nghi</li>
                  <li>An ninh 24/7</li>
                </ul>
              </div>
            </div>

            {/* Sports Facilities */}
            <div className="infrastructure-item">
              <div className="infrastructure-card">
                <div className="card-icon">⚽</div>
                <h3>Cơ sở thể thao</h3>
                <p>
                  Hệ thống cơ sở thể thao đa dạng, phục vụ nhu cầu rèn luyện sức khỏe và 
                  tổ chức các hoạt động thể thao.
                </p>
                <ul>
                  <li>Sân bóng đá cỏ nhân tạo</li>
                  <li>Sân bóng rổ, bóng chuyền</li>
                  <li>Phòng gym hiện đại</li>
                  <li>Hồ bơi trong nhà</li>
                </ul>
              </div>
            </div>

            {/* Technology Infrastructure */}
            <div className="infrastructure-item">
              <div className="infrastructure-card">
                <div className="card-icon">💻</div>
                <h3>Hạ tầng công nghệ</h3>
                <p>
                  Hệ thống hạ tầng công nghệ thông tin hiện đại, hỗ trợ tối đa cho việc giảng dạy 
                  và học tập.
                </p>
                <ul>
                  <li>WiFi phủ toàn campus</li>
                  <li>Hệ thống máy chủ hiện đại</li>
                  <li>Phòng máy tính 500+ máy</li>
                  <li>Hệ thống AV hiện đại</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Campus Images Section */}
          <div className="campus-images-section">
            <h2>Hình ảnh khu vực campus</h2>
            <div className="campus-gallery">
              <div className="gallery-item">
                <img src="/images/ptitbuilding.png" alt="Tòa nhà chính PTIT" />
                <p>Tòa nhà chính Học viện</p>
              </div>
              <div className="gallery-item">
                <img src="/images/thuvienptit.png" alt="Thư viện PTIT" />
                <p>Thư viện hiện đại</p>
              </div>
              <div className="gallery-item">
                <img src="/images/phonglapptit.png" alt="Phòng thí nghiệm" />
                <p>Phòng thí nghiệm chuyên ngành</p>
              </div>
              <div className="gallery-item">
                <img src="/images/ktx.png" alt="Ký túc xá" />
                <p>Khu ký túc xá sinh viên</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <footer className="ptit-footer">
        <div className="footer-container">
          <div className="footer-logo-section">
            <div className="footer-logo">
              <img src="/images/ptit-logo.png" alt="PTIT Logo" className="footer-logo-img" />
            </div>
            <div className="footer-title">
              <h3>HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG</h3>
              <p>Posts and Telecommunications Institute of Technology</p>
            </div>
          </div>

          <div className="footer-content">
            <div className="footer-column">
              <h4>Liên hệ</h4>
              <div className="contact-item">
                <strong>Số điện thoại liên hệ</strong>
                <p>024 3756 2186</p>
              </div>
              <div className="contact-item">
                <strong>Email</strong>
                <p>ctsv@ptit.edu.vn</p>
              </div>
            </div>

            <div className="footer-column">
              <h4>Địa chỉ</h4>
              <div className="contact-item">
                <strong>Trụ sở chính</strong>
                <p>Số 122 Hoàng Quốc Việt, phường Nghĩa Đô, thành phố Hà Nội.</p>
              </div>
              <div className="contact-item">
                <strong>Cơ sở đào tạo tại Hà Nội</strong>
                <p>Số 96A Trần Phú, phường Hà Đông, thành phố Hà Nội.</p>
              </div>
            </div>

            <div className="footer-column">
              <h4>Cơ sở TP. Hồ Chí Minh</h4>
              <div className="contact-item">
                <strong>Học viện cơ sở tại TP Hồ Chí Minh</strong>
                <p>Số 11 Nguyễn Đình Chiểu, phường Sài Gòn, Thành phố Hồ Chí Minh.</p>
              </div>
              <div className="contact-item">
                <strong>Cơ sở đào tạo tại TP Hồ Chí Minh</strong>
                <p>Số 97 Man Thiện, phường Tăng Nhơn Phú, thành phố Hồ Chí Minh.</p>
              </div>
            </div>
          </div>

          <div className="footer-links">
            <div className="links-column">
              <h4>Đường dẫn liên kết</h4>
              <ul>
                <li><a href="#">Bộ Khoa học và Công nghệ</a></li>
                <li><a href="#">Viện Khoa học Kỹ thuật Bưu điện</a></li>
                <li><a href="#">Viện Kinh tế Bưu điện</a></li>
                <li><a href="#">Viện Công nghệ Thông tin và Truyền thông CĐTГ</a></li>
              </ul>
            </div>
            <div className="links-column">
              <ul>
                <li><a href="#">Học viện Cơ sở TP Hồ Chí Minh</a></li>
                <li><a href="#">Trung tâm Đào tạo Bưu chính Viễn thông</a></li>
                <li><a href="#">Trung tâm Đào tạo quốc tế</a></li>
              </ul>
            </div>
            <div className="links-column">
              <ul>
                <li><a href="#">Cổng thông tin Đào tạo</a></li>
                <li><a href="#">Cổng thông tin Khoa học Công nghệ</a></li>
                <li><a href="#">Cổng thông tin Hợp tác quốc tế</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© Copyright 2024 Học viện Công nghệ Bưu chính Viễn thông. All rights reserved. Học viện Công nghệ Bưu chính Viễn thông giữ bản quyền nội dung trên website này</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Infrastructure;
