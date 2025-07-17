import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import newsService from '../services/newsService';
import userService from '../services/userService';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStudents: 0,
    totalTeachers: 0,
    totalNews: 0
  });
  const [users, setUsers] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // States cho quản lý user
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('Tất cả');
  
  // States cho modal
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [modalError, setModalError] = useState('');
  const [modalLoading, setModalLoading] = useState(false);
  const [userForm, setUserForm] = useState({
    username: '',
    fullName: '',
    email: '',
    phone: '',
    role: 'Sinh Viên',
    password: ''
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [usersData, newsData] = await Promise.all([
        userService.getUsers({ limit: 100 }),
        newsService.getNews({ limit: 50 })
      ]);
      
      setUsers(usersData.users || []);
      setNews(newsData.news || []);
      
      setStats({
        totalUsers: usersData.users?.length || 0,
        totalStudents: usersData.users?.filter(u => u.role === 'Sinh Viên').length || 0,
        totalTeachers: usersData.users?.filter(u => u.role === 'Giảng Viên').length || 0,
        totalNews: newsData.news?.length || 0
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const sidebarItems = [
    { id: 'home', icon: '🏠', label: 'Về Trang Chủ', description: 'Quay về trang chủ công cộng', isHomeLink: true },
    { id: 'dashboard', icon: '📊', label: 'Dashboard', active: true },
    { id: 'users', icon: '👥', label: 'Phân Quyền', description: 'Quản lý người dùng và phân quyền' },
    { id: 'students', icon: '🎓', label: 'Quy Định Sinh Viên', description: 'Quản lý quy định sinh viên' },
    { id: 'news', icon: '📰', label: 'Tin Tức', description: 'Quản lý tin tức và thông báo' },
    { id: 'departments', icon: '🏢', label: 'Khoa', description: 'Quản lý các khoa' },
    { id: 'rooms', icon: '🚪', label: 'Phòng', description: 'Quản lý phòng học và văn phòng' },
    { id: 'classes', icon: '📚', label: 'Lớp', description: 'Quản lý lớp học' },
    { id: 'settings', icon: '⚙️', label: 'Cấu Hình', description: 'Cài đặt hệ thống' }
  ];

  const renderDashboard = () => (
    <div className="dashboard-overview">
      <h2>Tổng Quan Hệ Thống PTIT</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{stats.totalUsers}</h3>
            <p>Tổng Người Dùng</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🎓</div>
          <div className="stat-content">
            <h3>{stats.totalStudents}</h3>
            <p>Sinh Viên</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">👨‍🏫</div>
          <div className="stat-content">
            <h3>{stats.totalTeachers}</h3>
            <p>Giảng Viên</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📰</div>
          <div className="stat-content">
            <h3>{stats.totalNews}</h3>
            <p>Tin Tức</p>
          </div>
        </div>
      </div>

      <div className="recent-activities">
        <div className="activity-section">
          <h3>Người Dùng Mới Nhất</h3>
          <div className="activity-list">
            {users.slice(0, 5).map(user => (
              <div key={user._id} className="activity-item">
                <div className="activity-avatar">
                  {user.fullName?.charAt(0) || '👤'}
                </div>
                <div className="activity-content">
                  <p><strong>{user.fullName}</strong></p>
                  <p className="activity-meta">{user.role} • {user.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="activity-section">
          <h3>Tin Tức Gần Đây</h3>
          <div className="activity-list">
            {news.slice(0, 5).map(article => (
              <div key={article._id} className="activity-item">
                <div className="activity-avatar">📰</div>
                <div className="activity-content">
                  <p><strong>{article.title}</strong></p>
                  <p className="activity-meta">
                    {new Date(article.createdAt).toLocaleDateString('vi-VN')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Hàm mở modal thêm user
  const handleAddUser = () => {
    setEditingUser(null);
    setUserForm({
      username: '',
      fullName: '',
      email: '',
      phone: '',
      role: 'Sinh Viên',
      password: ''
    });
    setModalError('');
    setShowUserModal(true);
  };

  // Hàm mở modal sửa user
  const handleEditUser = (user) => {
    setEditingUser(user);
    setUserForm({
      username: user.username,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone || '',
      role: user.role,
      password: ''
    });
    setModalError('');
    setShowUserModal(true);
  };

  // Hàm lưu user (thêm hoặc sửa)
  const handleSaveUser = async () => {
    // Prevent double submission
    if (modalLoading) {
      console.log('Already processing, ignoring duplicate request');
      return;
    }

    try {
      setModalLoading(true);
      setModalError('');

      console.log('Starting user save process...', userForm);

      // Validation
      if (!userForm.username || !userForm.fullName || !userForm.email || !userForm.role) {
        setModalError('Vui lòng điền đầy đủ thông tin bắt buộc');
        setModalLoading(false);
        return;
      }

      if (!editingUser && !userForm.password) {
        setModalError('Mật khẩu là bắt buộc khi tạo tài khoản mới');
        setModalLoading(false);
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(userForm.email)) {
        setModalError('Email không đúng định dạng');
        setModalLoading(false);
        return;
      }

      // Password validation for new users
      if (!editingUser && userForm.password.length < 6) {
        setModalError('Mật khẩu phải có ít nhất 6 ký tự');
        setModalLoading(false);
        return;
      }

      console.log('Creating/updating user:', userForm);

      if (editingUser) {
        console.log('Updating existing user:', editingUser._id);
        await userService.updateUser(editingUser._id, userForm);
      } else {
        console.log('Creating new user');
        await userService.createUser(userForm);
      }

      console.log('User save successful, reloading data...');

      // Reload data và đóng modal
      await loadDashboardData();
      setShowUserModal(false);
      setEditingUser(null);
      setUserForm({
        username: '',
        fullName: '',
        email: '',
        phone: '',
        role: 'Sinh Viên',
        password: ''
      });

      console.log('Modal closed, form reset');
    } catch (error) {
      console.error('Error saving user:', error);
      setModalError(error.message || 'Có lỗi xảy ra khi lưu tài khoản');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa tài khoản này?')) {
      try {
        await userService.deleteUser(userId);
        loadDashboardData();
        alert('Đã xóa tài khoản thành công!');
      } catch (error) {
        alert(error.message || 'Xóa tài khoản thất bại!');
      }
    }
  };

  const handleResetPassword = async (userId) => {
    if (window.confirm('Bạn có chắc chắn muốn reset mật khẩu cho tài khoản này?')) {
      try {
        const result = await userService.resetPassword(userId);
        alert(`Đã reset mật khẩu thành công! Mật khẩu mới: ${result.newPassword}`);
      } catch (error) {
        alert(error.message || 'Reset mật khẩu thất bại!');
      }
    }
  };

  const renderUserManagement = () => {
    const roles = ['Admin', 'Giảng Viên', 'Sinh Viên'];

    // Filter users based on search and role
    const filteredUsers = users.filter(user => {
      const matchesSearch = user.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           user.username?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = roleFilter === 'Tất cả' || user.role === roleFilter;
      return matchesSearch && matchesRole;
    });
    
    return (
      <div className="user-management">
        <div className="section-header">
          <h2>🔐 Quản Lý Phân Quyền</h2>
          <button className="btn btn-primary" onClick={handleAddUser}>
            ➕ Thêm Tài Khoản
          </button>
        </div>

        {/* Role Statistics */}
        <div className="role-stats">
          <div className="stats-row">
            {roles.map(role => (
              <div key={role} className="role-stat-card">
                <div className="role-icon">
                  {role === 'Admin' ? '👑' : 
                   role === 'Giảng Viên' ? '👨‍🏫' : '🎓'}
                </div>
                <div className="role-info">
                  <h4>{users.filter(u => u.role === role).length}</h4>
                  <p>{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="table-controls">
          <div className="controls-left">
            <div className="entries-control">
              <label>Hiển thị </label>
              <select defaultValue="10">
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
              <label> mục</label>
            </div>
            
            <div className="role-filter">
              <label>Lọc theo quyền: </label>
              <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
                <option value="Tất cả">Tất cả</option>
                {roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="search-control">
            <label>Tìm kiếm: </label>
            <input 
              type="text" 
              placeholder="Tên, email, username..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>▲ Tên Đăng Nhập</th>
                <th>Họ và Tên</th>
                <th>Email</th>
                <th>Điện Thoại</th>
                <th>Quyền</th>
                <th>Ngày Tạo</th>
                <th>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user._id}>
                  <td>
                    <div className="user-info">
                      <div className="user-avatar">
                        {user.fullName?.charAt(0) || '👤'}
                      </div>
                      <span>{user.username}</span>
                    </div>
                  </td>
                  <td>{user.fullName}</td>
                  <td>{user.email}</td>
                  <td>{user.phone || 'Chưa Có'}</td>
                  <td>
                    <span className={`role-badge role-${user.role.replace(/\s+/g, '-').toLowerCase()}`}>
                      {user.role === 'Admin' ? '👑 Admin' : 
                       user.role === 'Giảng Viên' ? '👨‍🏫 Giảng Viên' : '🎓 Sinh Viên'}
                    </span>
                  </td>
                  <td>{new Date(user.createdAt).toLocaleDateString('vi-VN')}</td>
                  <td className="actions">
                    <button 
                      className="btn btn-edit" 
                      onClick={() => handleEditUser(user)}
                      title="Chỉnh Sửa"
                    >
                      ✏️
                    </button>
                    <button 
                      className="btn btn-warning" 
                      onClick={() => handleResetPassword(user._id)}
                      title="Reset Mật Khẩu"
                    >
                      🔐
                    </button>
                    <button 
                      className="btn btn-delete" 
                      onClick={() => handleDeleteUser(user._id)}
                      title="Xóa Tài Khoản"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <span>Hiển thị 1 đến {Math.min(10, filteredUsers.length)} của {filteredUsers.length} mục</span>
          <div className="pagination-controls">
            <button className="btn btn-pagination">Trước</button>
            <button className="btn btn-pagination active">1</button>
            <button className="btn btn-pagination">Sau</button>
          </div>
        </div>

        {/* User Modal */}
        {showUserModal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h3>{editingUser ? '✏️ Chỉnh Sửa Tài Khoản' : '➕ Thêm Tài Khoản Mới'}</h3>
                <button className="close-btn" onClick={() => setShowUserModal(false)}>×</button>
              </div>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveUser();
              }}>
                <div className="modal-body">
                {modalError && (
                  <div className="error-message" style={{ 
                    backgroundColor: '#ffebee', 
                    color: '#c62828', 
                    padding: '10px', 
                    borderRadius: '4px', 
                    marginBottom: '15px',
                    border: '1px solid #ffcdd2'
                  }}>
                    ⚠️ {modalError}
                  </div>
                )}

                <div className="form-grid">
                  <div className="form-group">
                    <label>Tên Đăng Nhập *</label>
                    <input
                      type="text"
                      value={userForm.username}
                      onChange={(e) => setUserForm({...userForm, username: e.target.value})}
                      placeholder="Tên đăng nhập"
                      disabled={editingUser} // Không cho sửa username
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Họ và Tên *</label>
                    <input
                      type="text"
                      value={userForm.fullName}
                      onChange={(e) => setUserForm({...userForm, fullName: e.target.value})}
                      placeholder="Họ và tên đầy đủ"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      value={userForm.email}
                      onChange={(e) => setUserForm({...userForm, email: e.target.value})}
                      placeholder="email@example.com"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Số Điện Thoại</label>
                    <input
                      type="tel"
                      value={userForm.phone}
                      onChange={(e) => setUserForm({...userForm, phone: e.target.value})}
                      placeholder="0123456789"
                    />
                  </div>
                  
                  {!editingUser && (
                    <div className="form-group">
                      <label>Mật khẩu *</label>
                      <input
                        type="password"
                        value={userForm.password}
                        onChange={(e) => setUserForm({...userForm, password: e.target.value})}
                        placeholder="Mật khẩu"
                      />
                    </div>
                  )}
                  
                  <div className="form-group">
                    <label>Quyền *</label>
                    <select
                      value={userForm.role}
                      onChange={(e) => setUserForm({...userForm, role: e.target.value})}
                    >
                      {roles.map(role => (
                        <option key={role} value={role}>
                          {role === 'Admin' ? '👑 Admin' : 
                           role === 'Giảng Viên' ? '👨‍🏫 Giảng Viên' : '🎓 Sinh Viên'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Role Permissions Info */}
                <div className="role-permissions">
                  <h4>Quyền của vai trò "{userForm.role}":</h4>
                  <div className="permissions-list">
                    {userForm.role === 'Admin' && (
                      <ul>
                        <li>✅ Toàn quyền hệ thống</li>
                        <li>✅ Quản lý tài khoản và phân quyền</li>
                        <li>✅ Cài đặt hệ thống</li>
                        <li>✅ Quản lý tất cả nội dung</li>
                      </ul>
                    )}
                    {userForm.role === 'Giảng Viên' && (
                      <ul>
                        <li>✅ Xem dashboard</li>
                        <li>✅ Xem và quản lý tin tức</li>
                        <li>✅ Truy cập các chức năng giảng dạy</li>
                        <li>❌ Không được quản lý tài khoản người dùng</li>
                      </ul>
                    )}
                    {userForm.role === 'Sinh Viên' && (
                      <ul>
                        <li>✅ Xem dashboard cá nhân</li>
                        <li>✅ Xem tin tức và thông báo</li>
                        <li>✅ Truy cập các tính năng học tập</li>
                        <li>❌ Không có quyền quản lý</li>
                      </ul>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="modal-footer">
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setShowUserModal(false)}
                  disabled={modalLoading}
                  type="button"
                >
                  Hủy
                </button>
                <button 
                  className="btn btn-primary" 
                  type="submit"
                  disabled={modalLoading}
                >
                  {modalLoading ? (
                    <>⏳ Đang xử lý...</>
                  ) : (
                    editingUser ? 'Cập Nhật' : 'Tạo Tài Khoản'
                  )}
                </button>
              </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderStudentManagement = () => (
    <div className="student-management">
      <h2>Quy Định Sinh Viên</h2>
      <div className="content-section">
        <h3>📋 Quản Lý Sinh Viên PTIT</h3>
        <div className="student-stats">
          <div className="stat-item">
            <h4>{stats.totalStudents}</h4>
            <p>Tổng Sinh Viên Đăng Ký</p>
          </div>
          <div className="stat-item">
            <h4>{users.filter(u => u.role === 'Sinh Viên' && u.studentId?.startsWith('PTIT')).length}</h4>
            <p>Mã Sinh Viên Đã Cấp</p>
          </div>
        </div>
        
        <div className="student-actions">
          <button className="btn btn-primary">📊 Xuất Danh Sách Sinh Viên</button>
          <button className="btn btn-secondary">📥 Import Sinh Viên</button>
          <button className="btn btn-success">🎓 Cấp Mã Sinh Viên Hàng Loạt</button>
        </div>

        <div className="student-table-section">
          <h4>Danh Sách Sinh Viên Mới Đăng Ký</h4>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Họ Tên</th>
                <th>Email</th>
                <th>Mã Sinh Viên</th>
                <th>Ngày Đăng Ký</th>
                <th>Trạng Thái</th>
              </tr>
            </thead>
            <tbody>
              {users.filter(u => u.role === 'Sinh Viên').slice(0, 10).map(student => (
                <tr key={student._id}>
                  <td>{student.fullName}</td>
                  <td>{student.email}</td>
                  <td>
                    <span className="student-id">
                      {student.studentId || 'Chưa cấp'}
                    </span>
                  </td>
                  <td>{new Date(student.createdAt).toLocaleDateString('vi-VN')}</td>
                  <td>
                    <span className="status-badge status-active">Hoạt động</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderNewsManagement = () => (
    <div className="news-management">
      <div className="section-header">
        <h2>Quản Lý Tin Tức</h2>
        <button className="btn btn-primary">
          ➕ Thêm Tin Tức Mới
        </button>
      </div>

      <div className="news-stats">
        <div className="stat-card">
          <h3>{news.length}</h3>
          <p>Tổng Bài Viết</p>
        </div>
        <div className="stat-card">
          <h3>{news.filter(n => n.isPublished).length}</h3>
          <p>Đã Xuất Bản</p>
        </div>
        <div className="stat-card">
          <h3>{news.filter(n => !n.isPublished).length}</h3>
          <p>Bản Nháp</p>
        </div>
      </div>

      <div className="news-list">
        {news.slice(0, 10).map(article => (
          <div key={article._id} className="news-item">
            <div className="news-content">
              <h4>{article.title}</h4>
              <p className="news-meta">
                Tác giả: {article.author} • 
                {new Date(article.createdAt).toLocaleDateString('vi-VN')}
              </p>
              <p className="news-excerpt">{article.content?.substring(0, 100)}...</p>
            </div>
            <div className="news-actions">
              <button className="btn btn-edit">✏️ Sửa</button>
              <button className="btn btn-delete">🗑️ Xóa</button>
              <button className="btn btn-success">👁️ Xem</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSystemSettings = () => (
    <div className="system-settings">
      <h2>⚙️ Cấu Hình Hệ Thống</h2>
      
      <div className="settings-grid">
        <div className="setting-card">
          <h3>🎨 Giao Diện</h3>
          <div className="setting-item">
            <label>Logo PTIT</label>
            <input type="file" accept="image/*" />
          </div>
          <div className="setting-item">
            <label>Banner Trang Chủ</label>
            <input type="file" accept="image/*" />
          </div>
          <div className="setting-item">
            <label>Màu Chủ Đạo</label>
            <input type="color" defaultValue="#C41E3A" />
          </div>
        </div>

        <div className="setting-card">
          <h3>🏛️ Thông Tin Trường</h3>
          <div className="setting-item">
            <label>Tên Trường (Tiếng Việt)</label>
            <input type="text" defaultValue="Học viện Công nghệ Bưu chính Viễn thông" />
          </div>
          <div className="setting-item">
            <label>Tên Trường (Tiếng Anh)</label>
            <input type="text" defaultValue="Posts and Telecommunications Institute of Technology" />
          </div>
          <div className="setting-item">
            <label>Địa Chỉ</label>
            <textarea defaultValue="Số 122 Hoàng Quốc Việt, phường Nghĩa Đô, thành phố Hà Nội"></textarea>
          </div>
        </div>

        <div className="setting-card">
          <h3>📞 Liên Hệ</h3>
          <div className="setting-item">
            <label>Email Chính</label>
            <input type="email" defaultValue="ctsv@ptit.edu.vn" />
          </div>
          <div className="setting-item">
            <label>Số Điện Thoại</label>
            <input type="tel" defaultValue="024 3756 2186" />
          </div>
          <div className="setting-item">
            <label>Website</label>
            <input type="url" defaultValue="https://ptit.edu.vn" />
          </div>
        </div>

        <div className="setting-card">
          <h3>🔐 Bảo Mật</h3>
          <div className="setting-item">
            <label>Thời gian phiên đăng nhập</label>
            <select defaultValue="24">
              <option value="1">1 giờ</option>
              <option value="8">8 giờ</option>
              <option value="24">24 giờ</option>
              <option value="168">7 ngày</option>
            </select>
          </div>
          <div className="setting-item">
            <label>Yêu cầu mật khẩu mạnh</label>
            <input type="checkbox" defaultChecked />
          </div>
        </div>
      </div>

      <div className="settings-actions">
        <button className="btn btn-primary">💾 Lưu Cấu Hình</button>
        <button className="btn btn-secondary">🔄 Khôi Phục Mặc Định</button>
        <button className="btn btn-success">📁 Backup Hệ Thống</button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'users':
        return renderUserManagement();
      case 'students':
        return renderStudentManagement();
      case 'news':
        return renderNewsManagement();
      case 'settings':
        return renderSystemSettings();
      default:
        return (
          <div className="coming-soon">
            <h2>🚧 Chức năng đang phát triển</h2>
            <p>Chức năng "{sidebarItems.find(item => item.id === activeTab)?.label}" sẽ sớm được cập nhật.</p>
          </div>
        );
    }
  };

  if (loading) {
    return <div className="loading">⏳ Đang tải dữ liệu dashboard...</div>;
  }

  return (
    <div className="admin-dashboard-container">
        <div className="admin-sidebar">
          <div className="sidebar-header">
            <h3>🎓 PTIT Admin</h3>
            <p>Xin chào, {user?.fullName}</p>
          </div>
        
        <nav className="sidebar-nav">
          <div className="nav-section">
            <h4>ĐIỀU HƯỚNG</h4>
            <button 
              className="nav-item home-link"
              onClick={() => navigate('/')}
              title="Quay về trang chủ công cộng"
            >
              🏠 Về Trang Chủ
            </button>
          </div>

          <div className="nav-section">
            <h4>TRANG CHÍNH</h4>
            <button 
              className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              📊 Dashboard
            </button>
          </div>

          <div className="nav-section">
            <h4>QUẢN LÝ</h4>
            <button 
              className={`nav-item ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              👥 Phân Quyền
            </button>
            <button 
              className={`nav-item ${activeTab === 'students' ? 'active' : ''}`}
              onClick={() => setActiveTab('students')}
            >
              🎓 Quy Định Sinh Viên
            </button>
            <button 
              className={`nav-item ${activeTab === 'news' ? 'active' : ''}`}
              onClick={() => setActiveTab('news')}
            >
              📰 Tin Tức
            </button>
          </div>

          <div className="nav-section">
            <h4>TỔ CHỨC</h4>
            <button 
              className={`nav-item ${activeTab === 'departments' ? 'active' : ''}`}
              onClick={() => setActiveTab('departments')}
            >
              🏢 Khoa
            </button>
            <button 
              className={`nav-item ${activeTab === 'rooms' ? 'active' : ''}`}
              onClick={() => setActiveTab('rooms')}
            >
              🚪 Phòng
            </button>
            <button 
              className={`nav-item ${activeTab === 'classes' ? 'active' : ''}`}
              onClick={() => setActiveTab('classes')}
            >
              📚 Lớp
            </button>
          </div>

          <div className="nav-section">
            <h4>HỆ THỐNG</h4>
            <button 
              className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              ⚙️ Cấu Hình
            </button>
          </div>
        </nav>
      </div>

      <div className="admin-content">
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminDashboard;
