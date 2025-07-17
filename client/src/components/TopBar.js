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
  );
};

export default TopBar;
