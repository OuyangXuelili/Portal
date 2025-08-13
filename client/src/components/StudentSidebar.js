import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Sidebar.css';

const StudentSidebar = () => {
  const { user } = useAuth();

  const menuItems = [
    {
      title: 'ĐIỀU HƯỚNG',
      items: [
        {
          icon: '🏠',
          label: 'Trang Chủ',
          path: '/',
          description: 'Về trang chủ chính'
        }
      ]
    },
    {
      title: 'THÔNG TIN & QUY ĐỊNH',
      items: [
        {
          icon: '📰',
          label: 'Tin Tức Thông Báo',
          path: '/student-news',
          description: 'Xem tin tức và thông báo'
        },
        {
          icon: '📋',
          label: 'Quy Định Sinh Viên',
          path: '/student-regulations',
          description: 'Các quy định và nội quy dành cho sinh viên'
        }
      ]
    },
    {
      title: 'CÀI ĐẶT TÀI KHOẢN',
      items: [
        {
          icon: '⚙️',
          label: 'Cấu Hình Hệ Thống',
          path: '/student-settings',
          description: 'Cài đặt và cấu hình hệ thống'
        },
        {
          icon: '🔑',
          label: 'Đổi Mật Khẩu',
          path: '/student-change-password',
          description: 'Thay đổi mật khẩu tài khoản'
        },
        {
          icon: '🚪',
          label: 'Đăng Xuất',
          path: '/logout',
          description: 'Đăng xuất khỏi hệ thống'
        }
      ]
    }
  ];

  const renderMenuItem = (item) => (
    <NavLink
      key={item.path}
      to={item.path}
      className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
      title={item.description}
    >
      <span className="sidebar-icon">{item.icon}</span>
      <span className="sidebar-label">{item.label}</span>
    </NavLink>
  );

  return (
    <aside className="sidebar student-sidebar">
      <div className="sidebar-header">
        <div className="admin-info">
          <div className="ptit-logo">
            <img 
              src="/images/ptit-logo.png" 
              alt="PTIT Logo" 
              className="logo-img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="logo-fallback" style={{display: 'none'}}>
              <span>PTIT</span>
            </div>
          </div>
          <div className="admin-text">
            <div className="admin-title">Sinh Viên PTIT</div>
            <div className="admin-subtitle">Xin chào, {user?.fullName || 'Sinh viên'}</div>
            <div className="student-id">
              {user?.studentId ? `Mã SV: ${user.studentId}` : 'Chưa có mã sinh viên'}
            </div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((section) => (
          <div key={section.title} className="sidebar-section">
            <div className="sidebar-section-title">{section.title}</div>
            <div className="sidebar-items">
              {section.items.map(renderMenuItem)}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default StudentSidebar;
