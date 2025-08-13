// src/components/TopBar.js
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './TopBar.css';


const TopBar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="top-bar">
      <div className="top-bar-container">
        <div className="language-selector">
          <a href="#" className="active">VI</a>
          <a href="#">EN</a>
          <span className="separator">•</span>
          <a
            href="https://web.facebook.com/HocvienPTIT/?locale=vi_VN&_rdc=1&_rdr"
            className="social-icon"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/images/facebook.png" alt="Facebook" />
          </a>
          <a
            href="https://www.youtube.com/@PChannels"
            className="social-icon"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/images/youtube.png" alt="YouTube" />
          </a>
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
  );
};

export default TopBar;
