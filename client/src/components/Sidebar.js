import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
  const { user } = useAuth();

  const menuItems = [
    {
      title: 'ĐIỀU HƯỚNG',
      items: [
        {
          icon: '🏠',
          label: 'Về Trang Chủ',
          path: '/',
          roles: ['Admin', 'Quản Lý Giảng Viên', 'Quản Lý Sinh Viên', 'Giảng Viên', 'Sinh Viên']
        }
      ]
    },
    {
      title: 'HOME',
      items: [
        {
          icon: '📊',
          label: 'Dashboard',
          path: '/dashboard',
          roles: ['Admin', 'Quản Lý Giảng Viên', 'Quản Lý Sinh Viên', 'Giảng Viên', 'Sinh Viên']
        }
      ]
    },
    {
      title: 'PHÂN QUYỀN',
      items: [
        {
          icon: '👥',
          label: 'Phân Quyền',
          path: '/admin',
          roles: ['Admin']
        }
      ]
    },
    {
      title: 'THÀNH PHẦN',
      items: [
        {
          icon: '📰',
          label: 'Logo',
          path: '/logo',
          roles: ['Admin']
        },
        {
          icon: '🎨',
          label: 'Banner',
          path: '/banner',
          roles: ['Admin']
        },
        {
          icon: 'ℹ️',
          label: 'Giới Thiệu',
          path: '/about',
          roles: ['Admin']
        },
        {
          icon: '🏢',
          label: 'Cơ Cấu Tổ Chức',
          path: '/organization',
          roles: ['Admin']
        },
        {
          icon: '👥',
          label: 'Ban Công Khai',
          path: '/public-board',
          roles: ['Admin']
        },
        {
          icon: '📋',
          label: 'Quy Định Sinh Viên',
          path: '/student-rules',
          roles: ['Admin', 'Quản Lý Sinh Viên']
        },
        {
          icon: '🏫',
          label: 'Khoa',
          path: '/departments',
          roles: ['Admin', 'Quản Lý Giảng Viên']
        },
        {
          icon: '📞',
          label: 'Phòng',
          path: '/rooms',
          roles: ['Admin']
        },
        {
          icon: '📚',
          label: 'Lớp',
          path: '/classes',
          roles: ['Admin', 'Quản Lý Sinh Viên']
        }
      ]
    }
  ];

  const isMenuItemVisible = (item) => {
    return item.roles.includes(user?.role);
  };

  const renderMenuItem = (item) => (
    <NavLink
      key={item.path}
      to={item.path}
      className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
    >
      <span className="sidebar-icon">{item.icon}</span>
      <span className="sidebar-label">{item.label}</span>
    </NavLink>
  );

  return (
    <aside className="sidebar">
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
            <div className="admin-title">PTIT Admin</div>
            <div className="admin-subtitle">Xin chào, {user?.fullName || 'Administrator'}</div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((section) => {
          const visibleItems = section.items.filter(isMenuItemVisible);
          
          if (visibleItems.length === 0) return null;

          return (
            <div key={section.title} className="sidebar-section">
              <div className="sidebar-section-title">{section.title}</div>
              <div className="sidebar-items">
                {visibleItems.map(renderMenuItem)}
              </div>
            </div>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
