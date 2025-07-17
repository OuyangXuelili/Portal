import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    if (window.confirm('Bạn có chắc chắn muốn đăng xuất?')) {
      logout();
    }
  };

  const isActivePage = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      {/* Top Red Bar - Menu Navigation */}
      <div className="top-red-bar">
        <div className="top-red-content">
          <div className="language-social">
            <span className="lang">VI</span>
            <span className="lang">EN</span>
            <span className="divider">•</span>
            <a href="#" className="social-icon">📘</a>
            <a href="#" className="social-icon">📺</a>          </div>
          
          <div className="login-section">
            {user ? (
              <div className="user-logged-in">
                <Link to="/admin" className="admin-button">
                  ADMINISTRATOR
                </Link>
                <button className="logout-button" onClick={handleLogout}>ĐĂNG XUẤT</button>
              </div>
            ) : (
              <Link to="/login" className="login-button">
                ĐĂNG NHẬP
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Bottom White Bar - Logo and University Info */}
      <div className="bottom-white-bar">
        <div className="bottom-white-content">
          <div className="logo-section">
            <div className="ptit-logo-circle">
              <span className="logo-text">🏛️</span>
            </div>
            <div className="university-info">
              <h1 className="university-name-vi">HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG</h1>
              <p className="university-name-en">Posts and Telecommunications Institute of Technology</p>
            </div>
          </div>
          
        </div>
      </div>
    </>
  );
};

export default Header;
