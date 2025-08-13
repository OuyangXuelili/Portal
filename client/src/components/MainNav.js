import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MainNav.css';

const MainNav = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 800);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 800);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const menuItems = (
    <ul>
      <li className="dropdown">
        <Link to="/" className="active">Trang chủ <span className="dropdown-arrow"></span></Link>
      </li>
      <li className="dropdown">
        <span className="active">Giới thiệu <span className="dropdown-arrow">▾</span></span>
        <div className="dropdown-menu">
          <Link to="/university-overview">Tổng quan Học viện</Link>
          <Link to="/organizational-structure">Cơ cấu tổ chức</Link>
          <Link to="/infrastructure">Cơ sở vật chất</Link>
        </div>
      </li>
      <li className="dropdown">
        <span className="active">Tin tức & Sự kiện <span className="dropdown-arrow">▾</span></span>
        <div className="dropdown-menu">
          <Link to="/news">Tin tức</Link>
          <Link to="/events">Sự kiện</Link>
          <Link to="/announcements">Thông báo</Link>
        </div>
      </li>
      <li className="dropdown">
        <span className="active">Đào tạo <span className="dropdown-arrow">▾</span></span>
        <div className="dropdown-menu">
          <Link to="/undergraduate">Đào tạo đại học</Link>
          <Link to="/internationaltraining">Đào tạo quốc tế</Link>
          <Link to="/distancelearning">Đào tạo từ xa</Link>
          <Link to="/parttime">Đào tạo vừa làm vừa học</Link>
        </div>
      </li>
      <li className="dropdown">
        <span className="active">Tuyển sinh <span className="dropdown-arrow">▾</span></span>
        <div className="dropdown-menu">
          <Link to="/admissionundergraduate">Tuyển sinh đại học</Link>
          <Link to="/admissionpostgraduate">Tuyển sinh sau đại học</Link>
          <Link to="/admissionother">Tuyển sinh khác</Link>
        </div>
      </li>
      <li className="dropdown">
        <span className="active">Khoa học công nghệ <span className="dropdown-arrow">▾</span></span>
        <div className="dropdown-menu">
          <Link to="/sciencenews">Tin tức Khoa học Công nghệ</Link>
          <Link to="/scienceactivities">Hoạt động Khoa học Công nghệ</Link>
          <Link to="/researchunits">Đơn vị nghiên cứu</Link>
          <Link to="/sciencedocuments">Văn bản – Quy định</Link>
        </div>
      </li>
      <li className="dropdown">
        <span className="active">Hợp tác quốc tế <span className="dropdown-arrow">▾</span></span>
        <div className="dropdown-menu">
          <Link to="/internationalprojects">Chương trình – Dự án</Link>
          <Link to="/partnernetwork">Mạng lưới đối tác</Link>
          <Link to="/scholarshipexchange">Trao đổi học bổng</Link>
        </div>
      </li>
      <li className="dropdown">
        <span className="active">Sinh viên <span className="dropdown-arrow">▾</span></span>
        <div className="dropdown-menu">
          <Link to="/studentactivities">Hoạt động sinh viên</Link>
          <Link to="/studentscholarships">Học bổng</Link>
          <Link to="/studentsupport">Hỗ trợ sinh viên</Link>
          <Link to="https://slink.ptit.edu.vn/tai-chinh/cong-no">Dịch vụ cho sinh viên</Link>
        </div>
      </li>
    </ul>
  );

  return (
    <nav className="main-nav">
      {isMobile ? (
        <>
          <button className="hamburger" onClick={toggleSidebar}>
            &#9776;
          </button>
          {sidebarOpen && (
            <div className="sidebar">
              <div className="sidebar-close" onClick={() => setSidebarOpen(false)}>✕</div>
              {menuItems}
            </div>
          )}
        </>
      ) : (
        menuItems
      )}
    </nav>
  );
};

export default MainNav;
