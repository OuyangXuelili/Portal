import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import NewsManagement from '../components/NewsManagement';
import { useAuth } from '../contexts/AuthContext';
import newsService from '../services/newsService';
import userService from '../services/userService';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarVisible, setSidebarVisible] = useState(window.innerWidth > 800);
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
  const [statusFilter, setStatusFilter] = useState('Tất cả');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedRegulation, setSelectedRegulation] = useState(null);

  // States cho cấu hình hệ thống
  const [systemConfig, setSystemConfig] = useState({
    logo: '',
    banner: '',
    mainColor: '#C41E3A',
    schoolNameVN: 'Học viện Công nghệ Bưu chính Viễn thông',
    schoolNameEN: 'Posts and Telecommunications Institute of Technology',
    address: 'Số 122 Hoàng Quốc Việt, phường Nghĩa Đô, thành phố Hà Nội',
    email: 'ctsv@ptit.edu.vn',
    phone: '024 3756 2186',
    website: 'https://ptit.edu.vn',
    sessionDuration: '24',
    requireStrongPassword: true
  });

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
    password: '',
    status: 'active'
  });

  // States cho đổi mật khẩu
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  // States cho quản lý khoa
  const [selectedKhoa, setSelectedKhoa] = useState(null); // 'cntt', 'dtvt', 'bc', 'kt'
  const [selectedTab, setSelectedTab] = useState(null); // 'bomon', 'giangvien', 'lich'
  const [selectedDetail, setSelectedDetail] = useState(null); // 'bm1', 'bm2', ...
  const [selectedLecturer, setSelectedLecturer] = useState(null); // 'gv1', 'gv2', ...
  const [khoaList, setKhoaList] = useState([
    { id: 1, name: 'Khoa Công nghệ Thông tin' },
    { id: 2, name: 'Khoa Kỹ thuật Công nghệ' },
    { id: 3, name: 'Khoa Quản lý và Điều hành' },
    { id: 4, name: 'Khoa Hệ thống thông tin' },
    { id: 5, name: 'Khoa Hệ thống thông tin' },
  ]);

  // States cho quản lý phòng ban
  const [showStaff, setShowStaff] = useState(false);
  const [selectedPhongBan, setSelectedPhongBan] = useState(null);
  const [showDetail, setShowDetail] = useState(null);
  const [popup, setPopup] = useState(null);
  const [showAddClass, setShowAddClass] = useState(false);
  const [showClassDetail, setShowClassDetail] = useState(null);
  const [showStudentList, setShowStudentList] = useState(null);
  const [classSearchTerm, setClassSearchTerm] = useState('');
  const [selectedMajor, setSelectedMajor] = useState('Tất cả');
  const [selectedYear, setSelectedYear] = useState('Tất cả');
  const [classForm, setClassForm] = useState({
    maLop: '',
    nganh: '',
    khoa: '',
    bacHeDaoTao: '',
    nienKhoa: '',
    soLuongSinhVien: ''
  });

  // States cho quản lý khoa
  const [showAddDepartment, setShowAddDepartment] = useState(false);
  const [showDepartmentDetail, setShowDepartmentDetail] = useState(null);
  const [showBoMonList, setShowBoMonList] = useState(null);
  const [showNhanSuList, setShowNhanSuList] = useState(null);
  const [showLichPopup, setShowLichPopup] = useState(null);
  const [departmentSearchTerm, setDepartmentSearchTerm] = useState('');
  const [departmentForm, setDepartmentForm] = useState({
    tenKhoa: ''
  });

  // Thêm state cho logo
  const [selectedLogoFile, setSelectedLogoFile] = useState(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState('');

  // Khai báo các tab cho khoa (chỉ giữ lại 3 mục)
  const khoaTabs = [
    { key: 'departments', label: '📚 Các Bộ môn trực thuộc' },
    { key: 'lecturers', label: '👨‍🏫 Danh sách Giảng viên' },
    { key: 'schedule', label: '📅 Lịch hoạt động / Lịch họp' },
  ];

  // Style object cho phần quản lý khoa
  const boxStyle = {
    border: '1px solid red',
    padding: '10px',
    margin: '10px 0',
    background: '#fff',
    cursor: 'pointer',
    width: 300
  };
  const topbarStyle = {
    display: 'flex',
    gap: 20,
    padding: '10px 0',
    marginTop: 10,
    borderBottom: '1px solid #ddd',
    fontWeight: 'bold'
  };
  const tabStyle = (active) => ({
    cursor: 'pointer',
    color: '#007bff',
    borderBottom: active ? '2px solid #007bff' : 'none'
  });
  const menuItemStyle = {
    cursor: 'pointer',
    color: '#007bff',
    marginBottom: 8
  };

  const topbarMenuStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 28,
    fontSize: 20,
    fontWeight: 700,
    color: '#b30000',
    background: 'transparent',
    borderBottom: '2px solid #b30000',
    padding: '0 0 4px 0',
    marginBottom: 28,
    justifyContent: 'center'
  };
  const topbarMenuItemStyle = (active) => ({
    cursor: 'pointer',
    color: '#b30000',
    background: 'transparent',
    border: 'none',
    outline: 'none',
    padding: '0 12px 6px 12px',
    fontWeight: active ? 900 : 700,
    borderBottom: active ? '3px solid #b30000' : '3px solid transparent',
    textDecoration: 'none',
    fontSize: 20,
    transition: 'border-bottom 0.2s'
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 800) {
        setSidebarVisible(false);
      } else {
        setSidebarVisible(true); // hiện khi to
      }
    };

    window.addEventListener('resize', handleResize);

    // Gọi lần đầu để đồng bộ trạng thái với kích thước ban đầu
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Helper function để format thời gian
  const formatDateTime = (dateString) => {
    if (!dateString) return 'Chưa có thời gian';

    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const formattedDate = date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const formattedTime = date.toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit'
    });

    let relative = '';
    if (diffDays === 0) {
      relative = 'Hôm nay';
    } else if (diffDays === 1) {
      relative = 'Hôm qua';
    } else if (diffDays <= 7) {
      relative = `${diffDays} ngày trước`;
    } else if (diffDays <= 30) {
      relative = `${Math.ceil(diffDays / 7)} tuần trước`;
    } else if (diffDays <= 365) {
      relative = `${Math.ceil(diffDays / 30)} tháng trước`;
    } else {
      relative = `${Math.ceil(diffDays / 365)} năm trước`;
    }

    return {
      full: `${formattedDate} lúc ${formattedTime}`,
      date: formattedDate,
      time: formattedTime,
      relative: relative
    };
  };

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

  const renderDashboard = () => {
    if (loading) {
      return (
        <div className="dashboard-overview">
          <h2>Tổng Quan Hệ Thống PTIT</h2>
          <div className="loading-container">
            <div className="loading-spinner">
              <div className="spinner"></div>
              <p>Đang tải dữ liệu...</p>
            </div>
          </div>
        </div>
      );
    }

    return (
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
              <p>Tin Tức - Thông Báo</p>
            </div>
          </div>
        </div>

        <div className="recent-activities">
          <div className="activity-section">
            <h3>Người Dùng Mới Nhất</h3>
            <div className="activity-list">
              {users.length > 0 ? (
                users.slice(0, 5).map(user => (
                  <div key={user._id} className="activity-item">
                    <div className="activity-avatar">
                      {user.fullName?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div className="activity-content">
                      <p><strong>{user.fullName || 'Chưa có tên'}</strong></p>
                      <p className="activity-meta">
                        {user.role} • {user.email}
                        <br />
                        <div className="time-display">
                          <span className="time-icon">📅</span>
                          <span>{formatDateTime(user.createdAt).full}</span>
                          <span className="time-relative">({formatDateTime(user.createdAt).relative})</span>
                        </div>
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="activity-item">
                  <div className="activity-avatar">📭</div>
                  <div className="activity-content">
                    <p><strong>Chưa có dữ liệu</strong></p>
                    <p className="activity-meta">Chưa có người dùng nào đăng ký</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="activity-section">
            <h3>Tin Tức Gần Đây</h3>
            <div className="activity-list">
              {news.length > 0 ? (
                news.slice(0, 5).map(article => (
                  <div key={article._id} className="activity-item">
                    <div className="activity-avatar">📰</div>
                    <div className="activity-content">
                      <p><strong>{article.title}</strong></p>
                      <p className="activity-meta">
                        <div className="time-display">
                          <span className="time-icon">📅</span>
                          <span>{formatDateTime(article.createdAt).full}</span>
                          <span className="time-relative">({formatDateTime(article.createdAt).relative})</span>
                        </div>
                        {article.author && (
                          <div style={{ marginTop: '4px' }}>
                            <span className="time-icon">✍️</span>
                            <span>Đăng bởi: {typeof article.author === 'object' ? (article.author?.fullName || article.author?.username || 'Không rõ') : (article.author || 'Không rõ')}</span>
                          </div>
                        )}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="activity-item">
                  <div className="activity-avatar">📭</div>
                  <div className="activity-content">
                    <p><strong>Chưa có dữ liệu</strong></p>
                    <p className="activity-meta">Chưa có tin tức nào được đăng</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Hàm mở modal thêm user
  const handleAddUser = () => {
    setEditingUser(null);
    setUserForm({
      username: '',
      fullName: '',
      email: '',
      phone: '',
      role: 'Sinh Viên',
      password: '',
      status: 'active'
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
      password: '',
      status: user.status || 'active'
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

      // Username validation
      if (userForm.username.length < 3) {
        setModalError('Tên đăng nhập phải có ít nhất 3 ký tự');
        setModalLoading(false);
        return;
      }

      if (!/^[a-zA-Z0-9._-]+$/.test(userForm.username)) {
        setModalError('Tên đăng nhập chỉ được chứa chữ cái, số, dấu chấm, gạch dưới và gạch ngang');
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
        password: '',
        status: 'active'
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

        // Tạo modal hiển thị mật khẩu mới
        const passwordModal = document.createElement('div');
        passwordModal.className = 'password-reveal-modal';
        passwordModal.innerHTML = `
          <div class="password-modal-overlay">
            <div class="password-modal-content">
              <div class="password-modal-header">
                <h3>🔐 Mật khẩu mới đã được tạo</h3>
                <button class="close-password-modal" onclick="this.closest('.password-reveal-modal').remove()">✕</button>
              </div>
              <div class="password-modal-body">
                <div class="password-display">
                  <label>Mật khẩu mới:</label>
                  <div class="password-value">
                    <input type="text" value="${result.newPassword}" readonly id="newPasswordField" />
                    <button onclick="navigator.clipboard.writeText('${result.newPassword}'); this.textContent='✅ Đã copy'" class="copy-password-btn">📋 Copy</button>
                  </div>
                </div>
                <div class="password-warning">
                  <span class="warning-icon">⚠️</span>
                  <span>Lưu ý: Mật khẩu này chỉ hiển thị 1 lần duy nhất. Hãy lưu lại hoặc gửi cho người dùng ngay.</span>
                </div>
              </div>
              <div class="password-modal-footer">
                <button onclick="this.closest('.password-reveal-modal').remove()" class="btn btn-primary">Đã lưu mật khẩu</button>
              </div>
            </div>
          </div>
        `;

        document.body.appendChild(passwordModal);

        // Tự động select mật khẩu để dễ copy
        setTimeout(() => {
          const passwordField = document.getElementById('newPasswordField');
          if (passwordField) {
            passwordField.select();
            passwordField.focus();
          }
        }, 100);

        // Auto remove modal after 2 minutes for security
        setTimeout(() => {
          if (document.body.contains(passwordModal)) {
            passwordModal.remove();
          }
        }, 120000);

        loadDashboardData();
      } catch (error) {
        alert(error.message || 'Reset mật khẩu thất bại!');
      }
    }
  };

  const handleSetCustomPassword = async (userId, userFullName) => {
    const customPassword = prompt(`Nhập mật khẩu mới cho ${userFullName}:\n(Tối thiểu 6 ký tự)`);

    if (customPassword) {
      if (customPassword.length < 6) {
        alert('Mật khẩu phải có ít nhất 6 ký tự!');
        return;
      }

      if (window.confirm(`Bạn có chắc chắn muốn đặt mật khẩu "${customPassword}" cho ${userFullName}?`)) {
        try {
          await userService.setCustomPassword(userId, customPassword);
          alert('Đã đặt mật khẩu mới thành công!');
          loadDashboardData();
        } catch (error) {
          alert(error.message || 'Đặt mật khẩu thất bại!');
        }
      }
    }
  };

  const handleToggleUserStatus = async (userId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    const statusText = newStatus === 'active' ? 'kích hoạt' : 'khóa';

    if (window.confirm(`Bạn có chắc chắn muốn ${statusText} tài khoản này?`)) {
      try {
        await userService.updateUser(userId, { status: newStatus });
        loadDashboardData();
        alert(`Đã ${statusText} tài khoản thành công!`);
      } catch (error) {
        alert(error.message || `${statusText} tài khoản thất bại!`);
      }
    }
  };

  // Hàm xử lý đổi mật khẩu
  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordLoading) return;

    try {
      setPasswordLoading(true);
      setPasswordError('');

      console.log('Bắt đầu xử lý đổi mật khẩu...');

      // Validation
      if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
        setPasswordError('Vui lòng điền đầy đủ thông tin');
        setPasswordLoading(false);
        return;
      }

      if (passwordForm.newPassword.length < 6) {
        setPasswordError('Mật khẩu mới phải có ít nhất 6 ký tự');
        setPasswordLoading(false);
        return;
      }

      if (passwordForm.newPassword !== passwordForm.confirmPassword) {
        setPasswordError('Mật khẩu xác nhận không khớp');
        setPasswordLoading(false);
        return;
      }

      if (passwordForm.newPassword === passwordForm.currentPassword) {
        setPasswordError('Mật khẩu mới phải khác mật khẩu hiện tại');
        setPasswordLoading(false);
        return;
      }

      console.log('Đang gọi API đổi mật khẩu...');

      // Gọi API đổi mật khẩu
      const result = await userService.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      });

      console.log('API đổi mật khẩu thành công:', result);

      setPasswordSuccess(true);
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });

      // Tự động chuyển về dashboard sau 3 giây
      setTimeout(() => {
        setPasswordSuccess(false);
        setActiveTab('dashboard');
      }, 3000);

    } catch (error) {
      console.error('Lỗi khi đổi mật khẩu:', error);

      // Xử lý các loại lỗi khác nhau
      let errorMessage = 'Đổi mật khẩu thất bại';

      if (error.message) {
        errorMessage = error.message;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.status === 404) {
        errorMessage = 'Không tìm thấy người dùng';
      } else if (error.response?.status === 401) {
        errorMessage = 'Mật khẩu hiện tại không đúng';
      } else if (error.response?.status === 400) {
        errorMessage = 'Dữ liệu không hợp lệ';
      }

      setPasswordError(errorMessage);
    } finally {
      setPasswordLoading(false);
    }
  };

  const renderUserManagement = () => {
    const roles = ['Admin', 'Giảng Viên', 'Sinh Viên'];
    const statusOptions = ['active', 'inactive'];

    // Filter users based on search, role, and status
    const filteredUsers = users.filter(user => {
      const matchesSearch = user.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = roleFilter === 'Tất cả' || user.role === roleFilter;
      const matchesStatus = statusFilter === 'Tất cả' ||
        (statusFilter === 'Đang hoạt động' && (user.status === 'active' || !user.status)) ||
        (statusFilter === 'Bị khóa' && user.status === 'inactive');
      return matchesSearch && matchesRole && matchesStatus;
    });

    // Pagination
    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentUsers = filteredUsers.slice(startIndex, endIndex);

    return (
      <div className="user-management">
        <div className="section-header">
          <h2>Quản Lý Tài Khoản Người Dùng</h2>
          <button className="btn btn-primary" onClick={handleAddUser}>
            Thêm Tài Khoản Mới
          </button>
        </div>

        {/* User Statistics */}
        <div className="role-stats">
          <div className="stats-row">
            <div className="role-stat-card">
              <div className="role-info">
                <h4>{users.length}</h4>
                <p>Tổng Tài Khoản</p>
              </div>
            </div>
            {roles.map(role => (
              <div key={role} className="role-stat-card">
                <div className="role-info">
                  <h4>{users.filter(u => u.role === role).length}</h4>
                  <p>{role}</p>
                </div>
              </div>
            ))}
            <div className="role-stat-card">
              <div className="role-icon">✅</div>
              <div className="role-info">
                <h4>{users.filter(u => u.status === 'active' || !u.status).length}</h4>
                <p>Đang Hoạt Động</p>
              </div>
            </div>
            <div className="role-stat-card">
              <div className="role-icon">❌</div>
              <div className="role-info">
                <h4>{users.filter(u => u.status === 'inactive').length}</h4>
                <p>Bị Khóa</p>
              </div>
            </div>
          </div>
        </div>

        <div className="modern-table-controls">
          <div className="controls-section">
            <div className="filter-group">
              <div className="filter-item">
                <label className="filter-label">
                  Hiển thị
                </label>
                <select
                  className="modern-select entries-select"
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(parseInt(e.target.value));
                    setCurrentPage(1);
                  }}
                >
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
                <span className="filter-suffix">mục</span>
              </div>

              <div className="filter-item">
                <label className="filter-label">
                  Vai trò
                </label>
                <select
                  className="modern-select role-select"
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                >
                  <option value="Tất cả">Tất cả</option>
                  {roles.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>

              <div className="filter-item">
                <label className="filter-label">
                  Trạng thái
                </label>
                <select
                  className="modern-select status-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="Tất cả">Tất cả</option>
                  <option value="Đang hoạt động">Đang hoạt động</option>
                  <option value="Bị khóa">Bị khóa</option>
                </select>
              </div>
            </div>

            <div className="search-section">
              <div className="modern-search">
                <input
                  type="text"
                  className="search-input"
                  placeholder="Tìm kiếm theo tên, email, username..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    className="clear-search"
                    onClick={() => setSearchTerm('')}
                    title="Xóa tìm kiếm"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Họ và Tên</th>
                <th>Tên Đăng Nhập</th>
                <th>Email</th>
                <th>Vai Trò</th>
                <th>Trạng Thái</th>
                <th>Ngày Tạo</th>
                <th>Hành Động</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.length > 0 ? (
                currentUsers.map((user, index) => (
                  <tr key={user._id}>
                    <td>{startIndex + index + 1}</td>
                    <td>
                      <div className="user-info">
                        <div className="user-avatar">
                          {user.fullName?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <span>{user.fullName}</span>
                      </div>
                    </td>
                    <td>
                      <code className="username-code">{user.username}</code>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge role-${user.role.replace(/\s+/g, '-').toLowerCase()}`}>
                        {user.role === 'Admin' ? 'Admin' :
                          user.role === 'Giảng Viên' ? 'Giảng Viên' : 'Sinh Viên'}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${user.status === 'inactive' ? 'status-inactive' : 'status-active'}`}>
                        {user.status === 'inactive' ? '❌ Bị khóa' : '✅ Đang hoạt động'}
                      </span>
                    </td>
                    <td>
                      <div className="date-formatted">
                        <div className="date-main">{formatDateTime(user.createdAt).date}</div>
                        <div className="date-relative">{formatDateTime(user.createdAt).relative}</div>
                      </div>
                    </td>
                    <td className="actions">
                      <button
                        className="btn btn-edit"
                        onClick={() => handleEditUser(user)}
                        title="Chỉnh Sửa"
                      >
                        ✏️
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
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="no-data">
                    📭 Không có tài khoản nào phù hợp với tiêu chí tìm kiếm
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="modern-pagination">
          <div className="pagination-info">
            <span>
              Hiển thị <strong>{startIndex + 1}</strong> đến <strong>{Math.min(endIndex, filteredUsers.length)}</strong>
              của <strong>{filteredUsers.length}</strong> tài khoản
            </span>
          </div>
          <div className="modern-pagination-controls">
            <button
              className="modern-pagination-btn modern-pagination-prev"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              <span className="btn-icon">⬅️</span>
              Trước
            </button>
            <div className="pagination-numbers">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  className={`modern-pagination-number ${currentPage === page ? 'active' : ''}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
            </div>
            <button
              className="modern-pagination-btn modern-pagination-next"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Sau
              <span className="btn-icon">➡️</span>
            </button>
          </div>
        </div>

        {/* Modern User Modal */}
        {showUserModal && (
          <div className="modern-modal-overlay">
            <div className="modern-modal">
              <div className="modern-modal-header">
                <div className="modal-title">
                  <span className="modal-icon">
                    {editingUser ? '✏️' : '➕'}
                  </span>
                  <h3>{editingUser ? 'Chỉnh Sửa Tài Khoản' : 'Thêm Tài Khoản Mới'}</h3>
                </div>
                <button className="modern-close-btn" onClick={() => setShowUserModal(false)}>
                  <span>✕</span>
                </button>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveUser();
              }}>
                <div className="modern-modal-body">
                  {modalError && (
                    <div className="modern-error-message">
                      <span className="error-icon">⚠️</span>
                      <span className="error-text">{modalError}</span>
                    </div>
                  )}

                  <div className="modern-form-grid">
                    <div className="modern-form-group">
                      <label className="modern-label">
                        <span className="label-icon">👤</span>
                        Tên Đăng Nhập
                        <span className="required">*</span>
                        {editingUser && user?.role !== 'Admin' && (
                          <span className="permission-note"> (Chỉ Admin có quyền sửa)</span>
                        )}
                      </label>
                      <input
                        type="text"
                        className="modern-input"
                        value={userForm.username}
                        onChange={(e) => setUserForm({ ...userForm, username: e.target.value })}
                        placeholder="Tên đăng nhập"
                        disabled={editingUser && user?.role !== 'Admin'}
                      />
                      {editingUser && user?.role === 'Admin' && (
                        <div className="input-hint">
                          <span className="hint-icon">⚠️</span>
                          <span className="hint-text">Thay đổi tên đăng nhập có thể ảnh hưởng đến việc đăng nhập của người dùng</span>
                        </div>
                      )}
                      {editingUser && user?.role !== 'Admin' && (
                        <div className="input-hint">
                          <span className="hint-icon">🔒</span>
                          <span className="hint-text">Chỉ Admin mới có quyền thay đổi tên đăng nhập</span>
                        </div>
                      )}
                    </div>

                    <div className="modern-form-group">
                      <label className="modern-label">
                        <span className="label-icon">🏷️</span>
                        Họ và Tên
                        <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        className="modern-input"
                        value={userForm.fullName}
                        onChange={(e) => setUserForm({ ...userForm, fullName: e.target.value })}
                        placeholder="Họ và tên đầy đủ"
                      />
                    </div>

                    <div className="modern-form-group">
                      <label className="modern-label">
                        <span className="label-icon">📧</span>
                        Email
                        <span className="required">*</span>
                      </label>
                      <input
                        type="email"
                        className="modern-input"
                        value={userForm.email}
                        onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                        placeholder="email@example.com"
                      />
                    </div>

                    <div className="modern-form-group">
                      <label className="modern-label">
                        <span className="label-icon">📱</span>
                        Số Điện Thoại
                      </label>
                      <input
                        type="tel"
                        className="modern-input"
                        value={userForm.phone}
                        onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                        placeholder="0123456789"
                      />
                    </div>

                    {!editingUser && (
                      <div className="modern-form-group">
                        <label className="modern-label">
                          <span className="label-icon">🔐</span>
                          Mật khẩu
                          <span className="required">*</span>
                        </label>
                        <input
                          type="password"
                          className="modern-input"
                          value={userForm.password}
                          onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                          placeholder="Mật khẩu"
                        />
                      </div>
                    )}

                    {editingUser && (
                      <div className="password-info-section">
                        <h4 className="password-info-title">
                          <span className="password-info-icon">🔐</span>
                          Quản lý mật khẩu
                        </h4>
                        <div className="password-actions">
                          <button
                            type="button"
                            className="password-action-btn reset-btn"
                            onClick={() => {
                              setShowUserModal(false);
                              handleResetPassword(editingUser._id);
                            }}
                          >
                            <span className="btn-icon">🎲</span>
                            Tạo mật khẩu ngẫu nhiên
                          </button>
                          <button
                            type="button"
                            className="password-action-btn custom-btn"
                            onClick={() => {
                              setShowUserModal(false);
                              handleSetCustomPassword(editingUser._id, editingUser.fullName);
                            }}
                          >
                            <span className="btn-icon">🔑</span>
                            Đặt mật khẩu tùy chỉnh
                          </button>
                        </div>
                        <div className="password-note">
                          <span className="note-icon">ℹ️</span>
                          <span>Admin có thể reset hoặc đặt mật khẩu mới cho người dùng</span>
                        </div>
                      </div>
                    )}

                    <div className="modern-form-group">
                      <label className="modern-label">
                        <span className="label-icon">⚡</span>
                        Vai Trò
                        <span className="required">*</span>
                      </label>
                      <select
                        className="modern-select"
                        value={userForm.role}
                        onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                      >
                        {roles.map(role => (
                          <option key={role} value={role}>
                            {role === 'Admin' ? 'Admin' :
                              role === 'Giảng Viên' ? 'Giảng Viên' : 'Sinh Viên'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="modern-form-group">
                      <label className="modern-label">
                        <span className="label-icon">🔘</span>
                        Trạng Thái
                        <span className="required">*</span>
                      </label>
                      <select
                        className="modern-select"
                        value={userForm.status}
                        onChange={(e) => setUserForm({ ...userForm, status: e.target.value })}
                      >
                        <option value="active">✅ Đang hoạt động</option>
                        <option value="inactive">❌ Bị khóa</option>
                      </select>
                    </div>
                  </div>

                  {/* Modern Role Permissions */}
                  <div className="modern-permissions-section">
                    <h4 className="permissions-title">
                      <span className="permissions-icon">🔑</span>
                      Quyền của vai trò "{userForm.role}"
                    </h4>
                    <div className="modern-permissions-list">
                      {userForm.role === 'Admin' && (
                        <div className="permissions-grid">
                          <div className="permission-item granted">
                            <span className="perm-icon">✅</span>
                            <span>Toàn quyền hệ thống</span>
                          </div>
                          <div className="permission-item granted">
                            <span className="perm-icon">✅</span>
                            <span>Quản lý tài khoản và phân quyền</span>
                          </div>
                          <div className="permission-item granted">
                            <span className="perm-icon">✅</span>
                            <span>Cài đặt hệ thống</span>
                          </div>
                          <div className="permission-item granted">
                            <span className="perm-icon">✅</span>
                            <span>Quản lý tất cả nội dung</span>
                          </div>
                        </div>
                      )}
                      {userForm.role === 'Giảng Viên' && (
                        <div className="permissions-grid">
                          <div className="permission-item granted">
                            <span className="perm-icon">✅</span>
                            <span>Xem dashboard cá nhân</span>
                          </div>
                          <div className="permission-item granted">
                            <span className="perm-icon">✅</span>
                            <span>Xem tin tức và thông báo</span>
                          </div>
                          <div className="permission-item granted">
                            <span className="perm-icon">✅</span>
                            <span>Truy cập các tính năng học tập</span>
                          </div>
                          <div className="permission-item denied">
                            <span className="perm-icon">❌</span>
                            <span>Không có quyền quản lý</span>
                          </div>
                        </div>
                      )}
                      {userForm.role === 'Sinh Viên' && (
                        <div className="permissions-grid">
                          <div className="permission-item granted">
                            <span className="perm-icon">✅</span>
                            <span>Xem dashboard cá nhân</span>
                          </div>
                          <div className="permission-item granted">
                            <span className="perm-icon">✅</span>
                            <span>Xem tin tức và thông báo</span>
                          </div>
                          <div className="permission-item granted">
                            <span className="perm-icon">✅</span>
                            <span>Truy cập các tính năng học tập</span>
                          </div>
                          <div className="permission-item denied">
                            <span className="perm-icon">❌</span>
                            <span>Không có quyền quản lý</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="modern-modal-footer">
                  <button
                    className="modern-btn modern-btn-secondary"
                    onClick={() => setShowUserModal(false)}
                    disabled={modalLoading}
                    type="button"
                  >
                    <span className="btn-icon">❌</span>
                    Hủy
                  </button>
                  <button
                    className="modern-btn modern-btn-primary"
                    type="submit"
                    disabled={modalLoading}
                  >
                    {modalLoading ? (
                      <>
                        <span className="btn-icon loading">⏳</span>
                        Đang xử lý...
                      </>
                    ) : (
                      <>
                        <span className="btn-icon">{editingUser ? '💾' : '➕'}</span>
                        {editingUser ? 'Cập Nhật' : 'Tạo Tài Khoản'}
                      </>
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
                  <td>
                    <div className="date-formatted">
                      <div className="date-main">{formatDateTime(student.createdAt).date}</div>
                      <div className="date-relative">{formatDateTime(student.createdAt).relative}</div>
                    </div>
                  </td>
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

  const renderRoomManagement = () => {

    const phongBan = [
      {
        ten: "Phòng Tổ chức - Hành chính",
        lich: ["Họp Ban Giám đốc Thứ 2 hàng tuần", "Họp nội bộ Thứ 5 hàng tuần"],
        tailieu: ["Quy chế tổ chức", "Mẫu đề xuất nhân sự", "Mẫu quyết định hành chính"],
        thongbao: ["BGH nhắc nhở thực hiện đúng quy trình tổ chức", "Bổ sung hồ sơ nhân sự trước ngày 25/7"]
      },
      {
        ten: "Phòng Đào tạo",
        lich: ["Họp chuyên môn Thứ 4", "Tổng kết học kỳ hàng năm"],
        tailieu: ["Quy chế đào tạo", "Kế hoạch năm học", "Biểu mẫu chuyển lớp"],
        thongbao: ["BGH yêu cầu hoàn thành kế hoạch đào tạo năm 2025 trước 20/7", "Kiểm tra tiến độ giảng dạy tuần tới"]
      },
      {
        ten: "Phòng Kế hoạch - Tài chính",
        lich: ["Họp tài chính cuối tháng", "Họp kế hoạch quý"],
        tailieu: ["Kế hoạch tài chính", "Biểu mẫu dự toán", "Mẫu quyết toán chi phí"],
        thongbao: ["Báo cáo tài chính quý 2 nộp trước 28/7"]
      },
      {
        ten: "Phòng Công tác Sinh viên",
        lich: ["Họp công tác sinh viên thứ 6 hàng tuần", "Họp hỗ trợ sinh viên mới đầu kỳ"],
        tailieu: ["Quy chế CT sinh viên", "Biểu mẫu xác nhận sinh viên", "Hướng dẫn hỗ trợ học bổng"],
        thongbao: ["Nhắc nhở hoàn thiện kế hoạch hỗ trợ tân sinh viên"]
      },
      {
        ten: "Phòng Quản trị thiết bị",
        lich: ["Báo cáo kiểm kê thiết bị hàng tháng", "Kiểm tra hệ thống định kỳ"],
        tailieu: ["Biểu mẫu kiểm kê", "Biểu mẫu mua sắm thiết bị", "Hướng dẫn vận hành thiết bị"],
        thongbao: ["Thực hiện kiểm tra bảo trì toàn bộ hệ thống ngày 29/7"]
      },
    ];

    const nhanSuPhongBan = {
      "Phòng Tổ chức - Hành chính": [
        { hoTen: "Nguyễn Văn An", chucVu: "Trưởng phòng", email: "nguyenvanan@ptit.edu.vn", sdt: "0912xxxxxx", trangThai: "Đang công tác" },
        { hoTen: "Trần Thị Bình", chucVu: "Phó phòng", email: "tranthibinh@ptit.edu.vn", sdt: "0988xxxxxx", trangThai: "Đang công tác" },
        { hoTen: "Lê Văn Cường", chucVu: "Chuyên viên", email: "levancuong@ptit.edu.vn", sdt: "0977xxxxxx", trangThai: "Đang công tác" },
      ],
      "Phòng Đào tạo": [
        { hoTen: "Nguyễn Văn A", chucVu: "Trưởng phòng", email: "nguyenvana@ptit.edu.vn", sdt: "0912xxxxxx", trangThai: "Đang công tác" },
        { hoTen: "Trần Thị B", chucVu: "Phó phòng", email: "tranthib@ptit.edu.vn", sdt: "0988xxxxxx", trangThai: "Đang công tác" },
        { hoTen: "Lê Văn C", chucVu: "Chuyên viên", email: "levanc@ptit.edu.vn", sdt: "0977xxxxxx", trangThai: "Đang công tác" },
        { hoTen: "Phạm Thị D", chucVu: "Chuyên viên", email: "phamthid@ptit.edu.vn", sdt: "0966xxxxxx", trangThai: "Đang công tác" },
      ],
      "Phòng Kế hoạch - Tài chính": [
        { hoTen: "Vũ Thị E", chucVu: "Trưởng phòng", email: "vuthie@ptit.edu.vn", sdt: "0955xxxxxx", trangThai: "Đang công tác" },
        { hoTen: "Hoàng Văn F", chucVu: "Phó phòng", email: "hoangvanf@ptit.edu.vn", sdt: "0944xxxxxx", trangThai: "Đang công tác" },
        { hoTen: "Đỗ Thị G", chucVu: "Chuyên viên", email: "dothig@ptit.edu.vn", sdt: "0933xxxxxx", trangThai: "Đang công tác" },
      ],
      "Phòng Công tác Sinh viên": [
        { hoTen: "Ngô Văn H", chucVu: "Trưởng phòng", email: "ngovanh@ptit.edu.vn", sdt: "0922xxxxxx", trangThai: "Đang công tác" },
        { hoTen: "Lý Thị I", chucVu: "Phó phòng", email: "lythii@ptit.edu.vn", sdt: "0911xxxxxx", trangThai: "Đang công tác" },
        { hoTen: "Phan Văn K", chucVu: "Chuyên viên", email: "phanvank@ptit.edu.vn", sdt: "0900xxxxxx", trangThai: "Đang công tác" },
      ],
      "Phòng Quản trị thiết bị": [
        { hoTen: "Bùi Văn L", chucVu: "Trưởng phòng", email: "buivanl@ptit.edu.vn", sdt: "0899xxxxxx", trangThai: "Đang công tác" },
        { hoTen: "Đặng Thị M", chucVu: "Phó phòng", email: "dangthim@ptit.edu.vn", sdt: "0888xxxxxx", trangThai: "Đang công tác" },
        { hoTen: "Hồ Văn N", chucVu: "Chuyên viên", email: "hovan@ptit.edu.vn", sdt: "0877xxxxxx", trangThai: "Đang công tác" },
      ]
    };

    return (
      <div className="room-management">
        <div className="section-header">
          <h2>Quản Lý Phòng Ban</h2>
          <button className="btn btn-primary">🏢 Thêm phòng ban mới</button>
        </div>

        <div className="room-stats">
          <div className="stat-card">
            <div className="stat-icon">🏢</div>
            <div className="stat-content">
              <h3>{phongBan.length}</h3>
              <p>Tổng Phòng Ban</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>{Object.values(nhanSuPhongBan).reduce((total, nhanSu) => total + nhanSu.length, 0)}</h3>
              <p>Nhân Sự Đang Công Tác</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-content">
              <h3>{phongBan.reduce((total, phong) => total + phong.lich.length, 0)}</h3>
              <p>Lịch Hoạt Động</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📄</div>
            <div className="stat-content">
              <h3>{phongBan.reduce((total, phong) => total + phong.tailieu.length, 0)}</h3>
              <p>Tài Liệu và Biểu Mẫu</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📢</div>
            <div className="stat-content">
              <h3>{phongBan.reduce((total, phong) => total + phong.thongbao.length, 0)}</h3>
              <p>Thông Báo Nội Bộ</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h3>{phongBan.length}</h3>
              <p>Đang Hoạt Động</p>
            </div>
          </div>
        </div>

        <div className="room-actions">
          <button className="btn btn-primary">📊 Xuất báo cáo phòng ban</button>
          <button className="btn btn-secondary">📥 Nhập dữ liệu</button>
          <button className="btn btn-success">🔄 Đồng bộ thông tin</button>
        </div>

        <div className="room-table-section">
          <div className="modern-table-controls">
            <div className="controls-section">
              <div className="filter-group">
                <div className="filter-item">
                  <label className="filter-label">
                    Hiển thị
                  </label>
                  <select
                    className="modern-select entries-select"
                    value="10"
                  >
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                  <span className="filter-suffix">mục</span>
                </div>

                <div className="filter-item">
                  <label className="filter-label">
                    Trạng thái
                  </label>
                  <select
                    className="modern-select status-select"
                    value="Tất cả"
                  >
                    <option value="Tất cả">Tất cả</option>
                    <option value="Đang hoạt động">Đang hoạt động</option>
                    <option value="Tạm ngưng">Tạm ngưng</option>
                  </select>
                </div>
              </div>

              <div className="search-section">
                <div className="modern-search">
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Tìm kiếm theo tên phòng ban, chức năng..."
                  />
                </div>
              </div>
            </div>
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Tên Phòng Ban</th>
                <th>Nhóm Quản Lý</th>
                <th>Nhân Sự Phòng Ban</th>
                <th>Lịch</th>
                <th>Tài Liệu và Biểu Mẫu</th>
                <th>Thông Báo Nội Bộ</th>
                <th>Hành Động</th>
              </tr>
            </thead>
            <tbody>
              {phongBan.map((phong, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="room-info">
                      <div className="room-avatar">🏢</div>
                      <div className="room-details">
                        <div className="room-name">{phong.ten}</div>
                        <div className="room-status">Đang hoạt động</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <button
                      className="btn btn-info"
                      onClick={() => setPopup("group")}
                    >
                      📂 Nhóm quản lý
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-info"
                      onClick={() => {
                        setSelectedPhongBan(phong.ten);
                        setShowStaff(true);
                      }}
                    >
                      👨‍🏫 Nhân sự phòng ban
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-info"
                      onClick={() => setPopup({ type: "lich", data: phong.lich })}
                    >
                      🗓️ Lịch
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-info"
                      onClick={() => setPopup({ type: "tailieu", data: phong.tailieu })}
                    >
                      📄 Tài liệu và biểu mẫu
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-info"
                      onClick={() => setPopup({ type: "thongbao", data: phong.thongbao })}
                    >
                      📢 Thông báo nội bộ
                    </button>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="btn btn-edit" title="Chỉnh sửa thông tin">
                        ✏️
                      </button>
                      <button className="btn btn-delete" title="Xóa phòng ban">
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showStaff && (
          <div className="staff-section">
            <div className="section-header">
              <h3>Quản lý nhân sự phòng ban</h3>
              <button className="btn btn-secondary" onClick={() => {
                setShowStaff(false);
                setSelectedPhongBan(null);
              }}>✕ Đóng</button>
            </div>

            {/* Horizontal Menu Navigation */}
            <div className="staff-menu">
              {Object.keys(nhanSuPhongBan).map((tenPhong) => (
                <div
                  key={tenPhong}
                  className={`staff-menu-item ${selectedPhongBan === tenPhong ? 'active' : ''}`}
                  onClick={() => setSelectedPhongBan(tenPhong)}
                >
                  <div className="menu-item-icon">🏢</div>
                  <div className="menu-item-content">
                    <div className="menu-item-title">{tenPhong}</div>
                    <div className="menu-item-count">
                      {nhanSuPhongBan[tenPhong]?.length || 0} nhân sự
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Staff Content */}
            {selectedPhongBan && (
              <div className="staff-content">
                <div className="staff-header">
                  <h4>Danh sách nhân sự - {selectedPhongBan}</h4>
                  <span className="staff-count">
                    {nhanSuPhongBan[selectedPhongBan]?.length || 0} nhân sự
                  </span>
                </div>

                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>STT</th>
                      <th>Họ và tên</th>
                      <th>Chức vụ</th>
                      <th>Email nội bộ</th>
                      <th>Số điện thoại</th>
                      <th>Trạng thái</th>
                      <th>Hành động</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nhanSuPhongBan[selectedPhongBan]?.map((nv, index) => (
                      <tr key={index} onClick={() => setShowDetail(nv)}>
                        <td>{index + 1}</td>
                        <td>
                          <div className="user-info">
                            <div className="user-avatar">{nv.hoTen.charAt(0)}</div>
                            <div className="user-details">
                              <div className="user-name">{nv.hoTen}</div>
                              <div className="user-email">{nv.email}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="role-badge role-giảng-viên">{nv.chucVu}</span>
                        </td>
                        <td>{nv.email}</td>
                        <td>{nv.sdt}</td>
                        <td>
                          <span className="status-badge status-active">{nv.trangThai}</span>
                        </td>
                        <td>
                          <div className="actions">
                            <button className="btn btn-edit" title="Chỉnh sửa thông tin">
                              ✏️
                            </button>
                            <button className="btn btn-delete" title="Xóa nhân sự">
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* No Selection State */}
            {!selectedPhongBan && (
              <div className="no-selection">
                <div className="no-selection-content">
                  <div className="no-selection-icon">👥</div>
                  <h4>Chọn phòng ban để xem nhân sự</h4>
                  <p>Vui lòng chọn một phòng ban từ thanh điều hướng phía trên để xem danh sách nhân sự.</p>
                </div>
              </div>
            )}
          </div>
        )}

        {showDetail && (
          <div className="detail-modal">
            <div className="detail-content">
              <div className="detail-header">
                <h3>Thông tin nhân sự</h3>
                <button className="btn btn-secondary" onClick={() => setShowDetail(null)}>✕</button>
              </div>
              <div className="detail-body">
                <div className="detail-item">
                  <label>Họ và tên:</label>
                  <strong>{showDetail.hoTen}</strong>
                </div>
                <div className="detail-item">
                  <label>Chức vụ:</label>
                  <span>{showDetail.chucVu}</span>
                </div>
                <div className="detail-item">
                  <label>Email:</label>
                  <span>{showDetail.email}</span>
                </div>
                <div className="detail-item">
                  <label>Số điện thoại:</label>
                  <span>{showDetail.sdt}</span>
                </div>
                <div className="detail-item">
                  <label>Trạng thái:</label>
                  <span className="status-badge status-active">{showDetail.trangThai}</span>
                </div>
              </div>
              <div className="detail-actions">
                <button className="btn btn-edit">✏️ Chỉnh sửa</button>
                <button className="btn btn-delete">🗑️ Xóa</button>
                <button className="btn btn-secondary" onClick={() => setShowDetail(null)}>↩️ Quay lại</button>
              </div>
            </div>
          </div>
        )}

        {popup && (
          <div className="modern-modal-overlay" onClick={() => setPopup(null)}>
            <div className="modern-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modern-modal-header">
                <div className="modal-title">
                  <span className="modal-icon">
                    {popup === "group" ? "📂" :
                      popup.type === "lich" ? "🗓️" :
                        popup.type === "tailieu" ? "📄" : "📢"}
                  </span>
                  <h3>
                    {popup === "group" ? "Nhóm Quản Lý" :
                      popup.type === "lich" ? "Lịch Hoạt Động" :
                        popup.type === "tailieu" ? "Tài Liệu và Biểu Mẫu" :
                          "Thông Báo Nội Bộ"}
                  </h3>
                </div>
                <button className="modern-close-btn" onClick={() => setPopup(null)}>✕</button>
              </div>
              <div className="modern-modal-body">
                {popup === "group" && (
                  <ul className="popup-list">
                    <li>📂 Quản lý chương trình đào tạo</li>
                    <li>📂 Quản lý kế hoạch học tập và lịch học</li>
                    <li>📂 Quản lý lớp học và khóa học</li>
                    <li>📂 Quản lý thi cử và kiểm tra</li>
                    <li>📂 Quản lý bằng cấp và chứng chỉ</li>
                    <li>📂 Biểu mẫu và quy chế</li>
                  </ul>
                )}
                {popup?.type === "lich" && (
                  <ul className="popup-list">
                    {popup.data.map((lich, idx) => <li key={idx}>🗓️ {lich}</li>)}
                  </ul>
                )}
                {popup?.type === "tailieu" && (
                  <ul className="popup-list">
                    {popup.data.map((tl, idx) => <li key={idx}>📄 {tl}</li>)}
                  </ul>
                )}
                {popup?.type === "thongbao" && (
                  <ul className="popup-list">
                    {popup.data.map((tb, idx) => <li key={idx}>📢 {tb}</li>)}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Hàm xuất cấu hình ra file Excel
  const exportConfigToExcel = () => {
    // Tạo dữ liệu cho Excel
    const configData = [
      {
        'Danh Mục': 'Giao Diện',
        'Cấu Hình': 'Logo PTIT',
        'Giá Trị': systemConfig.logo || 'Chưa cập nhật',
        'Ghi Chú': 'File logo của trường'
      },
      {
        'Danh Mục': 'Giao Diện',
        'Cấu Hình': 'Banner Trang Chủ',
        'Giá Trị': systemConfig.banner || 'Chưa cập nhật',
        'Ghi Chú': 'Banner hiển thị trên trang chủ'
      },
      {
        'Danh Mục': 'Giao Diện',
        'Cấu Hình': 'Màu Chủ Đạo',
        'Giá Trị': systemConfig.mainColor,
        'Ghi Chú': 'Màu sắc chủ đạo của hệ thống'
      },
      {
        'Danh Mục': 'Thông Tin Trường',
        'Cấu Hình': 'Tên Trường (Tiếng Việt)',
        'Giá Trị': systemConfig.schoolNameVN,
        'Ghi Chú': 'Tên đầy đủ của trường bằng tiếng Việt'
      },
      {
        'Danh Mục': 'Thông Tin Trường',
        'Cấu Hình': 'Tên Trường (Tiếng Anh)',
        'Giá Trị': systemConfig.schoolNameEN,
        'Ghi Chú': 'Tên đầy đủ của trường bằng tiếng Anh'
      },
      {
        'Danh Mục': 'Thông Tin Trường',
        'Cấu Hình': 'Địa Chỉ',
        'Giá Trị': systemConfig.address,
        'Ghi Chú': 'Địa chỉ chính của trường'
      },
      {
        'Danh Mục': 'Liên Hệ',
        'Cấu Hình': 'Email Chính',
        'Giá Trị': systemConfig.email,
        'Ghi Chú': 'Email liên hệ chính của trường'
      },
      {
        'Danh Mục': 'Liên Hệ',
        'Cấu Hình': 'Số Điện Thoại',
        'Giá Trị': systemConfig.phone,
        'Ghi Chú': 'Số điện thoại liên hệ chính'
      },
      {
        'Danh Mục': 'Liên Hệ',
        'Cấu Hình': 'Website',
        'Giá Trị': systemConfig.website,
        'Ghi Chú': 'Website chính thức của trường'
      },
      {
        'Danh Mục': 'Bảo Mật',
        'Cấu Hình': 'Thời gian phiên đăng nhập',
        'Giá Trị': `${systemConfig.sessionDuration} giờ`,
        'Ghi Chú': 'Thời gian phiên đăng nhập tự động hết hạn'
      },
      {
        'Danh Mục': 'Bảo Mật',
        'Cấu Hình': 'Yêu cầu mật khẩu mạnh',
        'Giá Trị': systemConfig.requireStrongPassword ? 'Có' : 'Không',
        'Ghi Chú': 'Yêu cầu mật khẩu phải đủ mạnh'
      }
    ];

    // Tạo workbook và worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(configData);

    // Đặt độ rộng cột
    ws['!cols'] = [
      { width: 15 }, // Danh Mục
      { width: 25 }, // Cấu Hình
      { width: 40 }, // Giá Trị
      { width: 30 }  // Ghi Chú
    ];

    // Thêm worksheet vào workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Cấu Hình Hệ Thống');

    // Tạo tên file với timestamp
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
    const fileName = `CauHinhHeThong_PTIT_${timestamp}.xlsx`;

    // Xuất file
    XLSX.writeFile(wb, fileName);
  };

  // Hàm cập nhật cấu hình
  const updateSystemConfig = (field, value) => {
    setSystemConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Hàm cập nhật favicon
  const updateFavicon = (iconUrl) => {
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.getElementsByTagName('head')[0].appendChild(link);
    }
    link.href = iconUrl;
  };

  // Hàm xử lý khi chọn file logo
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedLogoFile(file);
      const url = URL.createObjectURL(file);
      setLogoPreviewUrl(url);
    } else {
      setSelectedLogoFile(null);
      setLogoPreviewUrl('');
    }
    // Không gọi updateSystemConfig ở đây nữa
  };

  // Hàm xử lý khi ấn LƯU CẤU HÌNH
  const handleSaveSystemConfig = () => {
    if (logoPreviewUrl) {
      updateFavicon(logoPreviewUrl);
    }
    // Có thể thêm các xử lý khác nếu cần
  };

  const renderSystemSettings = () => (
    <div className="system-settings">
      <h2>⚙️ Cấu Hình Hệ Thống</h2>

      <div className="settings-grid">
        <div className="setting-card">
          <h3>🎨 Giao Diện</h3>
          <div className="setting-item">
            <label>Logo PTIT</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoChange}
            />
            {logoPreviewUrl && (
              <div style={{ marginTop: 8 }}>
                <img src={logoPreviewUrl} alt="Logo preview" style={{ height: 40 }} />
              </div>
            )}
          </div>
          <div className="setting-item">
            <label>Banner Trang Chủ</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => updateSystemConfig('banner', e.target.files[0]?.name || '')}
            />
          </div>
          <div className="setting-item">
            <label>Màu Chủ Đạo</label>
            <input
              type="color"
              value={systemConfig.mainColor}
              onChange={(e) => updateSystemConfig('mainColor', e.target.value)}
            />
          </div>
        </div>

        <div className="setting-card">
          <h3>🏛️ Thông Tin Trường</h3>
          <div className="setting-item">
            <label>Tên Trường (Tiếng Việt)</label>
            <input
              type="text"
              value={systemConfig.schoolNameVN}
              onChange={(e) => updateSystemConfig('schoolNameVN', e.target.value)}
            />
          </div>
          <div className="setting-item">
            <label>Tên Trường (Tiếng Anh)</label>
            <input
              type="text"
              value={systemConfig.schoolNameEN}
              onChange={(e) => updateSystemConfig('schoolNameEN', e.target.value)}
            />
          </div>
          <div className="setting-item">
            <label>Địa Chỉ</label>
            <textarea
              value={systemConfig.address}
              onChange={(e) => updateSystemConfig('address', e.target.value)}
            ></textarea>
          </div>
        </div>

        <div className="setting-card">
          <h3>📞 Liên Hệ</h3>
          <div className="setting-item">
            <label>Email Chính</label>
            <input
              type="email"
              value={systemConfig.email}
              onChange={(e) => updateSystemConfig('email', e.target.value)}
            />
          </div>
          <div className="setting-item">
            <label>Số Điện Thoại</label>
            <input
              type="tel"
              value={systemConfig.phone}
              onChange={(e) => updateSystemConfig('phone', e.target.value)}
            />
          </div>
          <div className="setting-item">
            <label>Website</label>
            <input
              type="url"
              value={systemConfig.website}
              onChange={(e) => updateSystemConfig('website', e.target.value)}
            />
          </div>
        </div>

        <div className="setting-card">
          <h3>🔐 Bảo Mật</h3>
          <div className="setting-item">
            <label>Thời gian phiên đăng nhập</label>
            <select
              value={systemConfig.sessionDuration}
              onChange={(e) => updateSystemConfig('sessionDuration', e.target.value)}
            >
              <option value="1">1 giờ</option>
              <option value="8">8 giờ</option>
              <option value="24">24 giờ</option>
              <option value="168">7 ngày</option>
            </select>
          </div>
          <div className="setting-item">
            <label>Yêu cầu mật khẩu mạnh</label>
            <input
              type="checkbox"
              checked={systemConfig.requireStrongPassword}
              onChange={(e) => updateSystemConfig('requireStrongPassword', e.target.checked)}
            />
          </div>
        </div>
      </div>

      <div className="settings-actions">
        <button className="btn btn-primary" onClick={handleSaveSystemConfig}>
          💾 Lưu Cấu Hình
        </button>
        <button className="btn btn-secondary">🔄 Khôi Phục Mặc Định</button>
        <button className="btn btn-success">📁 Backup Hệ Thống</button>
      </div>
    </div>
  );

  // Render Phân Quyền
  const renderPermissionManagement = () => {
    // Định nghĩa danh sách vai trò
    const roles = ['admin', 'ADMIN', 'Giảng Viên', 'Sinh Viên'];

    // Hàm xác định quyền dựa trên vai trò
    const getPermissionByRole = (role) => {
      switch (role) {
        case 'admin':
        case 'ADMIN':
          return 'Toàn quyền hệ thống';
        case 'Giảng Viên':
        case 'giangvien':
          return 'Quản lý giảng viên';
        case 'Sinh Viên':
        case 'sinhvien':
          return 'Quyền lý sinh viên';
        default:
          return 'Toàn quyền hệ thống';
      }
    };

    // Lọc danh sách user theo tìm kiếm và filter
    const filteredUsers = users.filter(user => {
      const matchesSearch = user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase());

      // Xử lý filter theo quyền
      let matchesRole = true;
      if (roleFilter !== 'Tất cả') {
        const userPermission = getPermissionByRole(user.role);
        matchesRole = userPermission === roleFilter;
        console.log(`Filtering: User=${user.fullName}, Role=${user.role}, Permission=${userPermission}, Filter=${roleFilter}, Matches=${matchesRole}`);
      }

      const matchesStatus = statusFilter === 'Tất cả' || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });

    console.log('Filtered users count:', filteredUsers.length);
    console.log('Current filters:', { roleFilter, statusFilter, searchTerm });

    // Tính toán phân trang
    const totalPages = Math.max(1, Math.ceil(filteredUsers.length / itemsPerPage));
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentUsers = filteredUsers.slice(startIndex, endIndex);

    console.log('Pagination:', { totalPages, startIndex, endIndex, currentUsersLength: currentUsers.length });

    return (
      <div className="permission-management">
        <div className="section-header">
          <h2>Quản Lý Phân Quyền</h2>

        </div>


        <div className="permission-table-section">
          <div className="modern-table-controls">
            <div className="controls-section">
              <div className="filter-group">
                <div className="filter-item">
                  <label className="filter-label">
                    Hiển thị
                  </label>
                  <select
                    className="modern-select entries-select"
                    value={itemsPerPage}
                    onChange={(e) => setItemsPerPage(Number(e.target.value))}
                  >
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                  <span className="filter-suffix">mục</span>
                </div>

                <div className="filter-item">
                  <label className="filter-label">
                    Quyền
                  </label>
                  <select
                    className="modern-select role-select"
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                  >
                    <option value="Tất cả">Tất cả</option>
                    <option value="Toàn quyền hệ thống">Toàn quyền hệ thống</option>
                    <option value="Quản lý giảng viên">Quản lý giảng viên</option>
                    <option value="Quyền lý sinh viên">Quyền lý sinh viên</option>
                  </select>
                </div>

                <div className="filter-item">
                  <label className="filter-label">
                    Trạng thái
                  </label>
                  <select
                    className="modern-select status-select"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="Tất cả">Tất cả</option>
                    <option value="Đang hoạt động">Đang hoạt động</option>
                    <option value="Bị khóa">Bị khóa</option>
                  </select>
                </div>
              </div>

              <div className="search-section">
                <div className="modern-search">
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Tìm kiếm theo họ tên, tên đăng nhập, email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && (
                    <button
                      className="clear-search"
                      onClick={() => setSearchTerm('')}
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Họ và Tên</th>
                <th>Tên đăng nhập</th>
                <th>Email</th>
                <th>Số điện thoại</th>
                <th>Vai trò</th>
                <th>Quyền</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.length > 0 ? (
                currentUsers.map((user, index) => (
                  <tr key={user._id}>
                    <td>{startIndex + index + 1}</td>
                    <td>
                      <div className="user-info">
                        <div className="user-avatar">{user.fullName.charAt(0)}</div>
                        <div className="user-details">
                          <div className="user-name">{user.fullName}</div>
                          <div className="username-code">@{user.username}</div>
                        </div>
                      </div>
                    </td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>{user.phone || 'Chưa cập nhật'}</td>
                    <td>
                      <span className={`role-badge role-${user.role.toLowerCase().replace(' ', '-')}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span className="permission-badge">
                        {getPermissionByRole(user.role)}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge status-${user.status}`}>
                        {user.status === 'active' ? 'Đang hoạt động' : 'Tạm ngưng'}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="no-data">
                    <div style={{ textAlign: 'center', padding: '20px' }}>
                      <span style={{ fontSize: '24px' }}>📭</span>
                      <p>Không có người dùng nào phù hợp với tiêu chí lọc</p>
                      <p style={{ fontSize: '12px', color: '#666' }}>
                        Thử thay đổi bộ lọc hoặc tìm kiếm
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Phân trang */}
          {totalPages > 1 && (
            <div className="modern-pagination">
              <div className="pagination-info">
                <span className="info-icon">📊</span>
                Hiển thị <strong>{startIndex + 1}</strong> đến <strong>{Math.min(endIndex, filteredUsers.length)}</strong>
                trong tổng số <strong>{filteredUsers.length}</strong> người dùng
              </div>

              <div className="modern-pagination-controls">
                <button
                  className="modern-pagination-btn"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  ← Trước
                </button>

                <div className="pagination-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      className={`modern-pagination-number ${page === currentPage ? 'active' : ''}`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  className="modern-pagination-btn"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Sau →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal thêm người dùng mới */}
        {showUserModal && (
          <div className="modern-modal-overlay" onClick={() => setShowUserModal(false)}>
            <div className="modern-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modern-modal-header">
                <div className="modal-title">
                  <span className="modal-icon">👤</span>
                  <h3>{editingUser ? 'Chỉnh sửa người dùng' : 'Thêm người dùng mới'}</h3>
                </div>
                <button className="modern-close-btn" onClick={() => setShowUserModal(false)}>✕</button>
              </div>
              <div className="modern-modal-body">
                {modalError && (
                  <div className="modern-error-message">
                    <span className="error-icon">⚠️</span>
                    {modalError}
                  </div>
                )}

                <div className="modern-form-grid">
                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">👤</span>
                      Họ và tên <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className="modern-input"
                      placeholder="Nhập họ và tên đầy đủ"
                      value={userForm.fullName}
                      onChange={(e) => setUserForm({ ...userForm, fullName: e.target.value })}
                    />
                  </div>

                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">📧</span>
                      Email <span className="required">*</span>
                    </label>
                    <input
                      type="email"
                      className="modern-input"
                      placeholder="example@ptit.edu.vn"
                      value={userForm.email}
                      onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                    />
                  </div>

                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">📱</span>
                      Số điện thoại
                    </label>
                    <input
                      type="tel"
                      className="modern-input"
                      placeholder="0912345678"
                      value={userForm.phone}
                      onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                    />
                  </div>

                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">🔑</span>
                      Tên đăng nhập <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className="modern-input"
                      placeholder="username"
                      value={userForm.username}
                      onChange={(e) => setUserForm({ ...userForm, username: e.target.value })}
                    />
                  </div>

                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">🎭</span>
                      Vai trò <span className="required">*</span>
                    </label>
                    <select
                      className="modern-input"
                      value={userForm.role}
                      onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                    >
                      <option value="Sinh Viên">Sinh viên</option>
                      <option value="Giảng Viên">Giảng viên</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>

                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">🔒</span>
                      Mật khẩu {!editingUser && <span className="required">*</span>}
                    </label>
                    <input
                      type="password"
                      className="modern-input"
                      placeholder={editingUser ? "Để trống nếu không thay đổi" : "Nhập mật khẩu"}
                      value={userForm.password}
                      onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                    />
                  </div>
                </div>

                <div className="modern-permissions-section">
                  <div className="permissions-title">
                    <span className="permissions-icon">🔐</span>
                    Quyền hạn người dùng
                  </div>
                  <div className="permissions-grid">
                    <div className={`permission-item ${userForm.role === 'admin' ? 'granted' : 'denied'}`}>
                      <span className="perm-icon">⚡</span>
                      Toàn quyền hệ thống
                    </div>
                    <div className={`permission-item ${userForm.role === 'Giảng Viên' ? 'granted' : 'denied'}`}>
                      <span className="perm-icon">👨‍🏫</span>
                      Quản lý giảng viên
                    </div>
                    <div className={`permission-item ${userForm.role === 'Sinh Viên' ? 'granted' : 'denied'}`}>
                      <span className="perm-icon">🎓</span>
                      Quyền lý sinh viên
                    </div>
                  </div>
                </div>
              </div>
              <div className="modern-modal-footer">
                <button className="modern-btn modern-btn-secondary" onClick={() => setShowUserModal(false)}>
                  Hủy
                </button>
                <button
                  className="modern-btn modern-btn-primary"
                  onClick={handleSaveUser}
                  disabled={modalLoading}
                >
                  <span className="btn-icon">{modalLoading ? '⏳' : '💾'}</span>
                  {editingUser ? 'Cập nhật' : 'Tạo người dùng'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderDepartmentsManagement = () => {
    const danhSachKhoa = [
      {
        id: 1,
        tenKhoa: "Khoa Công nghệ Thông tin",
        boMonTrucThuoc: [
          "Bộ môn Mạng máy tính và Truyền thông dữ liệu",
          "Bộ môn Kỹ thuật phần mềm",
          "Bộ môn Hệ thống thông tin",
          "Bộ môn Khoa học máy tính và Trí tuệ nhân tạo",
          "Bộ môn An toàn thông tin"
        ],
        nhanSu: [
          { stt: 1, tenNhanSu: "PGS.TS Nguyễn Văn An", chucVu: "Trưởng khoa", sdt: "0912xxxxxx", email: "nguyenvanan@ptit.edu.vn", trinhDo: "PGS.TS" },
          { stt: 2, tenNhanSu: "TS Trần Thị Bình", chucVu: "Phó khoa", sdt: "0988xxxxxx", email: "tranthibinh@ptit.edu.vn", trinhDo: "TS" },
          { stt: 3, tenNhanSu: "ThS Lê Văn Cường", chucVu: "Chuyên viên", sdt: "0977xxxxxx", email: "levancuong@ptit.edu.vn", trinhDo: "ThS" }
        ],
        lich: [
          "Họp khoa định kỳ: Thứ 2 hàng tuần lúc 14:00",
          "Hội thảo CNTT: 25/07/2025",
          "Sự kiện Tech Day: 30/07/2025"
        ],
        taiLieu: [
          "Quy định giảng dạy khoa CNTT",
          "Biểu mẫu đánh giá sinh viên",
          "Hướng dẫn thực tập tốt nghiệp",
          "Quy chế đào tạo ngành CNTT"
        ],
        thongBao: [
          "BGH yêu cầu cập nhật chương trình đào tạo 2025",
          "Thông báo tuyển sinh ngành CNTT năm 2025",
          "Lịch bảo vệ đồ án tốt nghiệp tháng 8/2025"
        ]
      },
      {
        id: 2,
        tenKhoa: "Khoa Điện tử - Viễn thông",
        boMonTrucThuoc: [
          "Bộ môn Viễn thông 1",
          "Bộ môn Viễn thông 2",
          "Bộ môn Kỹ thuật điện tử",
          "Bộ môn Điện tử Y sinh"
        ],
        nhanSu: [
          { stt: 1, tenNhanSu: "GS.TS Vũ Thị E", chucVu: "Trưởng khoa", sdt: "0955xxxxxx", email: "vuthie@ptit.edu.vn", trinhDo: "GS.TS" },
          { stt: 2, tenNhanSu: "PGS.TS Hoàng Văn F", chucVu: "Phó khoa", sdt: "0944xxxxxx", email: "hoangvanf@ptit.edu.vn", trinhDo: "PGS.TS" },
          { stt: 3, tenNhanSu: "TS Đỗ Thị G", chucVu: "Chuyên viên", sdt: "0933xxxxxx", email: "dothig@ptit.edu.vn", trinhDo: "TS" }
        ],
        lich: [
          "Họp khoa: Thứ 3 hàng tuần lúc 15:00",
          "Hội thảo Điện tử - Viễn thông: 28/07/2025",
          "Workshop IoT: 02/08/2025"
        ],
        taiLieu: [
          "Quy định thực hành phòng lab",
          "Biểu mẫu báo cáo thí nghiệm",
          "Hướng dẫn đồ án môn học",
          "Quy chế đào tạo ngành ĐTVT"
        ],
        thongBao: [
          "Thông báo mở lớp IoT cho sinh viên năm 3",
          "Lịch kiểm tra thiết bị phòng lab",
          "Thông báo tuyển sinh ngành ĐTVT 2025"
        ]
      },
      {
        id: 3,
        tenKhoa: "Khoa Báo chí - Truyền thông Đa phương tiện",
        boMonTrucThuoc: [
          "Bộ môn Báo chí",
          "Bộ môn Truyền thông đa phương tiện",
          "Bộ môn Truyền thông số"
        ],
        nhanSu: [
          { stt: 1, tenNhanSu: "TS Ngô Văn H", chucVu: "Trưởng khoa", sdt: "0922xxxxxx", email: "ngovanh@ptit.edu.vn", trinhDo: "TS" },
          { stt: 2, tenNhanSu: "ThS Lý Thị I", chucVu: "Phó khoa", sdt: "0911xxxxxx", email: "lythii@ptit.edu.vn", trinhDo: "ThS" },
          { stt: 3, tenNhanSu: "ThS Phan Văn K", chucVu: "Chuyên viên", sdt: "0900xxxxxx", email: "phanvank@ptit.edu.vn", trinhDo: "ThS" }
        ],
        lich: [
          "Họp khoa: Thứ 4 hàng tuần lúc 16:00",
          "Festival Truyền thông: 01/08/2025",
          "Triển lãm sản phẩm sinh viên: 05/08/2025"
        ],
        taiLieu: [
          "Quy định sản xuất nội dung",
          "Biểu mẫu đánh giá dự án",
          "Hướng dẫn thực tập báo chí",
          "Quy chế đào tạo ngành BC"
        ],
        thongBao: [
          "Thông báo tuyển sinh ngành Báo chí 2025",
          "Lịch thực tập tại các tòa soạn",
          "Thông báo cuộc thi sáng tạo nội dung số"
        ]
      },
      {
        id: 4,
        tenKhoa: "Khoa Kinh tế - Quản lý",
        boMonTrucThuoc: [
          "Bộ môn Kinh tế số",
          "Bộ môn Quản trị doanh nghiệp",
          "Bộ môn Marketing và Thương mại điện tử",
          "Bộ môn Tài chính Kế toán"
        ],
        nhanSu: [
          { stt: 1, tenNhanSu: "PGS.TS Bùi Văn L", chucVu: "Trưởng khoa", sdt: "0899xxxxxx", email: "buivanl@ptit.edu.vn", trinhDo: "PGS.TS" },
          { stt: 2, tenNhanSu: "TS Đặng Thị M", chucVu: "Phó khoa", sdt: "0888xxxxxx", email: "dangthim@ptit.edu.vn", trinhDo: "TS" },
          { stt: 3, tenNhanSu: "ThS Hồ Văn N", chucVu: "Chuyên viên", sdt: "0877xxxxxx", email: "hovan@ptit.edu.vn", trinhDo: "ThS" }
        ],
        lich: [
          "Họp khoa: Thứ 5 hàng tuần lúc 14:30",
          "Hội thảo Kinh tế số: 03/08/2025",
          "Diễn đàn doanh nghiệp: 08/08/2025"
        ],
        taiLieu: [
          "Quy định thực tập doanh nghiệp",
          "Biểu mẫu báo cáo tài chính",
          "Hướng dẫn làm luận văn",
          "Quy chế đào tạo ngành KT"
        ],
        thongBao: [
          "Thông báo tuyển sinh ngành Kinh tế 2025",
          "Lịch thực tập tại các doanh nghiệp",
          "Thông báo hội thảo việc làm sinh viên"
        ]
      }
    ];

    // Lọc danh sách khoa theo tìm kiếm
    const filteredDepartments = danhSachKhoa.filter(khoa => {
      const matchesSearch = khoa.tenKhoa.toLowerCase().includes(departmentSearchTerm.toLowerCase());
      return matchesSearch;
    });

    const handleAddDepartment = () => {
      setShowAddDepartment(true);
    };

    const handleSaveDepartment = () => {
      // Logic lưu khoa mới
      setShowAddDepartment(false);
      setDepartmentForm({
        tenKhoa: ''
      });
    };

    const handleEditDepartment = (khoa) => {
      setShowDepartmentDetail(khoa);
    };

    const handleDeleteDepartment = (id) => {
      // Logic xóa khoa
      console.log('Xóa khoa:', id);
    };

    const handleShowBoMon = (khoa) => {
      setShowBoMonList(khoa);
    };

    const handleShowNhanSu = (khoa) => {
      setShowNhanSuList(khoa);
    };

    const handleShowLich = (khoa) => {
      setShowLichPopup({ type: "lich", data: khoa.lich, title: khoa.tenKhoa });
    };

    const handleShowTaiLieu = (khoa) => {
      setShowLichPopup({ type: "tailieu", data: khoa.taiLieu, title: khoa.tenKhoa });
    };

    const handleShowThongBao = (khoa) => {
      setShowLichPopup({ type: "thongbao", data: khoa.thongBao, title: khoa.tenKhoa });
    };

    return (
      <div className="department-management">
        <div className="section-header">
          <h2>Quản Lý Khoa</h2>
          <button className="btn btn-primary" onClick={handleAddDepartment}>🏢 Thêm khoa mới</button>
        </div>

        <div className="department-stats">
          <div className="stat-card">
            <div className="stat-icon">🏢</div>
            <div className="stat-content">
              <h3>{danhSachKhoa.length}</h3>
              <p>Tổng Số Khoa</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-content">
              <h3>{danhSachKhoa.reduce((total, khoa) => total + khoa.boMonTrucThuoc.length, 0)}</h3>
              <p>Tổng Bộ Môn</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>{danhSachKhoa.reduce((total, khoa) => total + khoa.nhanSu.length, 0)}</h3>
              <p>Tổng Nhân Sự</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-content">
              <h3>{danhSachKhoa.reduce((total, khoa) => total + khoa.lich.length, 0)}</h3>
              <p>Sự Kiện Đang Diễn Ra</p>
            </div>
          </div>
        </div>

        <div className="department-table-section">
          <div className="modern-table-controls">
            <div className="controls-section">
              <div className="filter-group">
                <div className="filter-item">
                  <label className="filter-label">
                    Hiển thị
                  </label>
                  <select
                    className="modern-select entries-select"
                    value="10"
                  >
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                  <span className="filter-suffix">mục</span>
                </div>
              </div>

              <div className="search-section">
                <div className="modern-search">
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Tìm kiếm theo tên khoa..."
                    value={departmentSearchTerm}
                    onChange={(e) => setDepartmentSearchTerm(e.target.value)}
                  />
                  {departmentSearchTerm && (
                    <button
                      className="clear-search"
                      onClick={() => setDepartmentSearchTerm('')}
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Tên Khoa</th>
                <th>Các bộ môn trực thuộc</th>
                <th>Nhân sự</th>
                <th>Lịch</th>
                <th>Tài liệu / Biểu mẫu</th>
                <th>Thông báo</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {filteredDepartments.map((khoa, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="department-info">
                      <div className="department-avatar">🏢</div>
                      <div className="department-details">
                        <div className="department-name">{khoa.tenKhoa}</div>
                        <div className="department-status">Đang hoạt động</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <button
                      className="btn btn-info"
                      onClick={() => handleShowBoMon(khoa)}
                    >
                      Xem chi tiết
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-info"
                      onClick={() => handleShowNhanSu(khoa)}
                    >
                      Xem
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-info"
                      onClick={() => handleShowLich(khoa)}
                    >
                      Xem
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-info"
                      onClick={() => handleShowTaiLieu(khoa)}
                    >
                      Xem
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-info"
                      onClick={() => handleShowThongBao(khoa)}
                    >
                      Xem
                    </button>
                  </td>
                  <td>
                    <div className="actions">
                      <button
                        className="btn btn-edit"
                        title="Chỉnh sửa khoa"
                        onClick={() => handleEditDepartment(khoa)}
                      >
                        ✏️
                      </button>
                      <button
                        className="btn btn-delete"
                        title="Xóa khoa"
                        onClick={() => handleDeleteDepartment(khoa.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal thêm khoa mới */}
        {showAddDepartment && (
          <div className="modern-modal-overlay" onClick={() => setShowAddDepartment(false)}>
            <div className="modern-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modern-modal-header">
                <div className="modal-title">
                  <span className="modal-icon">🏢</span>
                  <h3>Thêm Khoa Mới</h3>
                </div>
                <button className="modern-close-btn" onClick={() => setShowAddDepartment(false)}>✕</button>
              </div>
              <div className="modern-modal-body">
                <div className="modern-form-grid">
                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">🏷️</span>
                      Tên khoa <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className="modern-input"
                      placeholder="VD: Khoa Công nghệ Thông tin"
                      value={departmentForm.tenKhoa}
                      onChange={(e) => setDepartmentForm({ ...departmentForm, tenKhoa: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <div className="modern-modal-footer">
                <button className="modern-btn modern-btn-secondary" onClick={() => setShowAddDepartment(false)}>
                  Hủy
                </button>
                <button className="modern-btn modern-btn-primary" onClick={handleSaveDepartment}>
                  Tạo khoa
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Chi tiết khoa */}
        {showDepartmentDetail && (
          <div className="department-detail-section">
            <div className="section-header">
              <h3>Chi tiết khoa - {showDepartmentDetail.tenKhoa}</h3>
              <button className="btn btn-secondary" onClick={() => setShowDepartmentDetail(null)}>✕ Đóng</button>
            </div>
            <div className="coming-soon">
              <div className="coming-soon-content">
                <div className="coming-soon-icon">🚧</div>
                <h2>Đang phát triển</h2>
                <p>Chức năng chi tiết khoa sẽ sớm được cập nhật trong phiên bản tiếp theo.</p>
              </div>
            </div>
          </div>
        )}

        {/* Danh sách bộ môn trực thuộc */}
        {showBoMonList && (
          <div className="bomon-list-section">
            <div className="section-header">
              <h3>Các bộ môn trực thuộc - {showBoMonList.tenKhoa}</h3>
              <button className="btn btn-secondary" onClick={() => setShowBoMonList(null)}>✕ Đóng</button>
            </div>

            <div className="bomon-list">
              {showBoMonList.boMonTrucThuoc.map((boMon, index) => (
                <div key={index} className="bomon-item">
                  <div className="bomon-number">{index + 1}️⃣</div>
                  <div className="bomon-name">{boMon}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Danh sách nhân sự */}
        {showNhanSuList && (
          <div className="nhanSu-list-section">
            <div className="section-header">
              <h3>Danh sách nhân sự - {showNhanSuList.tenKhoa}</h3>
              <button className="btn btn-secondary" onClick={() => setShowNhanSuList(null)}>✕ Đóng</button>
            </div>

            <table className="admin-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Tên nhân sự</th>
                  <th>Chức vụ</th>
                  <th>Số điện thoại</th>
                  <th>Email</th>
                  <th>Trình độ</th>
                </tr>
              </thead>
              <tbody>
                {showNhanSuList.nhanSu.map((ns, index) => (
                  <tr key={index}>
                    <td>{ns.stt}</td>
                    <td>
                      <div className="user-info">
                        <div className="user-avatar">{ns.tenNhanSu.charAt(0)}</div>
                        <div className="user-details">
                          <div className="user-name">{ns.tenNhanSu}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="role-badge role-giảng-viên">{ns.chucVu}</span>
                    </td>
                    <td>{ns.sdt}</td>
                    <td>{ns.email}</td>
                    <td>
                      <span className="status-badge status-active">{ns.trinhDo}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Popup cho Lịch, Tài liệu, Thông báo */}
        {showLichPopup && (
          <div className="modern-modal-overlay" onClick={() => setShowLichPopup(null)}>
            <div className="modern-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modern-modal-header">
                <div className="modal-title">
                  <span className="modal-icon">
                    {showLichPopup.type === "lich" ? "📅" :
                      showLichPopup.type === "tailieu" ? "📄" : "📢"}
                  </span>
                  <h3>
                    {showLichPopup.type === "lich" ? "Lịch hoạt động" :
                      showLichPopup.type === "tailieu" ? "Tài liệu / Biểu mẫu" :
                        "Thông báo"} - {showLichPopup.title}
                  </h3>
                </div>
                <button className="modern-close-btn" onClick={() => setShowLichPopup(null)}>✕</button>
              </div>
              <div className="modern-modal-body">
                <ul className="popup-list">
                  {showLichPopup.data.map((item, idx) => (
                    <li key={idx}>
                      {showLichPopup.type === "lich" ? "📅" :
                        showLichPopup.type === "tailieu" ? "📄" : "📢"} {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderClassManagement = () => {
    const lopHoc = [
      {
        maLop: "CNTT-K65-01",
        nganh: "Công nghệ thông tin",
        khoa: "Khoa Công nghệ Thông tin",
        bacHeDaoTao: "Đại học",
        nienKhoa: "2025-2029",
        soLuongSinhVien: 45,
        trangThai: "Đang hoạt động"
      },
      {
        maLop: "CNTT-K65-02",
        nganh: "Công nghệ thông tin",
        khoa: "Khoa Công nghệ Thông tin",
        bacHeDaoTao: "Đại học",
        nienKhoa: "2025-2029",
        soLuongSinhVien: 42,
        trangThai: "Đang hoạt động"
      },
      {
        maLop: "DTVT-K65-01",
        nganh: "Điện tử - Viễn thông",
        khoa: "Khoa Điện tử - Viễn thông",
        bacHeDaoTao: "Đại học",
        nienKhoa: "2025-2029",
        soLuongSinhVien: 38,
        trangThai: "Đang hoạt động"
      },
      {
        maLop: "BC-K65-01",
        nganh: "Báo chí - Truyền thông",
        khoa: "Khoa Báo chí - Truyền thông",
        bacHeDaoTao: "Đại học",
        nienKhoa: "2025-2029",
        soLuongSinhVien: 35,
        trangThai: "Đang hoạt động"
      },
      {
        maLop: "KT-K65-01",
        nganh: "Kinh tế - Quản lý",
        khoa: "Khoa Kinh tế - Quản lý",
        bacHeDaoTao: "Đại học",
        nienKhoa: "2025-2029",
        soLuongSinhVien: 40,
        trangThai: "Đang hoạt động"
      }
    ];

    const danhSachSinhVien = {
      "CNTT-K65-01": [
        { stt: 1, maSinhVien: "SV001", tenSinhVien: "Nguyễn Văn An", tenDangNhap: "nguyenvanan", email: "an@ptit.edu.vn", matKhau: "********", tienTrinhHoc: "Đang học" },
        { stt: 2, maSinhVien: "SV002", tenSinhVien: "Trần Thị Bình", tenDangNhap: "tranthibinh", email: "binh@ptit.edu.vn", matKhau: "********", tienTrinhHoc: "Đang học" },
        { stt: 3, maSinhVien: "SV003", tenSinhVien: "Lê Văn Cường", tenDangNhap: "levancuong", email: "cuong@ptit.edu.vn", matKhau: "********", tienTrinhHoc: "Bảo lưu" }
      ],
      "CNTT-K65-02": [
        { stt: 1, maSinhVien: "SV004", tenSinhVien: "Phạm Thị Dung", tenDangNhap: "phamthidung", email: "dung@ptit.edu.vn", matKhau: "********", tienTrinhHoc: "Đang học" },
        { stt: 2, maSinhVien: "SV005", tenSinhVien: "Hoàng Văn Em", tenDangNhap: "hoangvanem", email: "em@ptit.edu.vn", matKhau: "********", tienTrinhHoc: "Đã học xong" }
      ],
      "DTVT-K65-01": [
        { stt: 1, maSinhVien: "SV006", tenSinhVien: "Vũ Thị Phương", tenDangNhap: "vuthiphuong", email: "phuong@ptit.edu.vn", matKhau: "********", tienTrinhHoc: "Đang học" }
      ]
    };



    // Lọc danh sách lớp theo tìm kiếm
    const filteredClasses = lopHoc.filter(lop => {
      const matchesSearch = lop.maLop.toLowerCase().includes(classSearchTerm.toLowerCase()) ||
        lop.nganh.toLowerCase().includes(classSearchTerm.toLowerCase()) ||
        lop.khoa.toLowerCase().includes(classSearchTerm.toLowerCase());
      const matchesMajor = selectedMajor === 'Tất cả' || lop.nganh === selectedMajor;
      const matchesYear = selectedYear === 'Tất cả' || lop.nienKhoa === selectedYear;

      return matchesSearch && matchesMajor && matchesYear;
    });

    const handleAddClass = () => {
      setShowAddClass(true);
    };

    const handleSaveClass = () => {
      // Logic lưu lớp mới
      setShowAddClass(false);
      setClassForm({
        maLop: '',
        nganh: '',
        khoa: '',
        bacHeDaoTao: '',
        nienKhoa: '',
        soLuongSinhVien: ''
      });
    };

    const handleEditClass = (lop) => {
      setShowClassDetail(lop);
    };

    const handleDeleteClass = (maLop) => {
      // Logic xóa lớp
      console.log('Xóa lớp:', maLop);
    };

    const handleShowStudents = (maLop) => {
      setShowStudentList(maLop);
    };

    return (
      <div className="class-management">
        <div className="section-header">
          <h2>Quản Lý Lớp Học</h2>
          <button className="btn btn-primary" onClick={handleAddClass}>🎓 Thêm lớp mới</button>
        </div>

        <div className="class-stats">
          <div className="stat-card">
            <div className="stat-icon">🎓</div>
            <div className="stat-content">
              <h3>{lopHoc.length}</h3>
              <p>Tổng Số Lớp</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>{lopHoc.reduce((total, lop) => total + lop.soLuongSinhVien, 0)}</h3>
              <p>Tổng Sinh Viên</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏢</div>
            <div className="stat-content">
              <h3>{new Set(lopHoc.map(lop => lop.khoa)).size}</h3>
              <p>Số Khoa</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-content">
              <h3>{new Set(lopHoc.map(lop => lop.nganh)).size}</h3>
              <p>Số Ngành</p>
            </div>
          </div>
        </div>

        <div className="class-table-section">
          <div className="modern-table-controls">
            <div className="controls-section">
              <div className="filter-group">
                <div className="filter-item">
                  <label className="filter-label">
                    Hiển thị
                  </label>
                  <select
                    className="modern-select entries-select"
                    value="10"
                  >
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                  <span className="filter-suffix">mục</span>
                </div>

                <div className="filter-item">
                  <label className="filter-label">
                    Ngành
                  </label>
                  <select
                    className="modern-select major-select"
                    value={selectedMajor}
                    onChange={(e) => setSelectedMajor(e.target.value)}
                  >
                    <option value="Tất cả">Tất cả</option>
                    <option value="Công nghệ thông tin">Công nghệ thông tin</option>
                    <option value="Điện tử - Viễn thông">Điện tử - Viễn thông</option>
                    <option value="Báo chí - Truyền thông">Báo chí - Truyền thông</option>
                    <option value="Kinh tế - Quản lý">Kinh tế - Quản lý</option>
                  </select>
                </div>

                <div className="filter-item">
                  <label className="filter-label">
                    Niên khóa
                  </label>
                  <select
                    className="modern-select year-select"
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                  >
                    <option value="Tất cả">Tất cả</option>
                    <option value="2025-2029">2025-2029</option>
                    <option value="2024-2028">2024-2028</option>
                    <option value="2023-2027">2023-2027</option>
                  </select>
                </div>
              </div>

              <div className="search-section">
                <div className="modern-search">
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Tìm kiếm theo mã lớp, ngành, khoa..."
                    value={classSearchTerm}
                    onChange={(e) => setClassSearchTerm(e.target.value)}
                  />
                  {classSearchTerm && (
                    <button
                      className="clear-search"
                      onClick={() => setClassSearchTerm('')}
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Mã Lớp</th>
                <th>Ngành</th>
                <th>Khoa</th>
                <th>Bậc Hệ Đào Tạo</th>
                <th>Niên Khóa</th>
                <th>Số Lượng Sinh Viên</th>
                <th>Hành Động</th>
              </tr>
            </thead>
            <tbody>
              {filteredClasses.map((lop, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="class-info">
                      <div className="class-avatar">🎓</div>
                      <div className="class-details">
                        <div className="class-name">{lop.maLop}</div>
                        <div className="class-status">{lop.trangThai}</div>
                      </div>
                    </div>
                  </td>
                  <td>{lop.nganh}</td>
                  <td>{lop.khoa}</td>
                  <td>{lop.bacHeDaoTao}</td>
                  <td>{lop.nienKhoa}</td>
                  <td>
                    <button
                      className="btn btn-info student-count-btn"
                      onClick={() => handleShowStudents(lop.maLop)}
                    >
                      {lop.soLuongSinhVien} sinh viên
                    </button>
                  </td>
                  <td>
                    <div className="actions">
                      <button
                        className="btn btn-edit"
                        title="Chỉnh sửa lớp"
                        onClick={() => handleEditClass(lop)}
                      >
                        ✏️
                      </button>
                      <button
                        className="btn btn-delete"
                        title="Xóa lớp"
                        onClick={() => handleDeleteClass(lop.maLop)}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal thêm lớp mới */}
        {showAddClass && (
          <div className="modern-modal-overlay" onClick={() => setShowAddClass(false)}>
            <div className="modern-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modern-modal-header">
                <div className="modal-title">
                  <span className="modal-icon">🎓</span>
                  <h3>Thêm Lớp Mới</h3>
                </div>
                <button className="modern-close-btn" onClick={() => setShowAddClass(false)}>✕</button>
              </div>
              <div className="modern-modal-body">
                <div className="modern-form-grid">
                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">🏷️</span>
                      Mã lớp <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className="modern-input"
                      placeholder="VD: CNTT-K65-01"
                      value={classForm.maLop}
                      onChange={(e) => setClassForm({ ...classForm, maLop: e.target.value })}
                    />
                  </div>

                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">📚</span>
                      Ngành <span className="required">*</span>
                    </label>
                    <select
                      className="modern-input"
                      value={classForm.nganh}
                      onChange={(e) => setClassForm({ ...classForm, nganh: e.target.value })}
                    >
                      <option value="">Chọn ngành</option>
                      <option value="Công nghệ thông tin">Công nghệ thông tin</option>
                      <option value="Điện tử - Viễn thông">Điện tử - Viễn thông</option>
                      <option value="Báo chí - Truyền thông">Báo chí - Truyền thông</option>
                      <option value="Kinh tế - Quản lý">Kinh tế - Quản lý</option>
                    </select>
                  </div>

                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">🏢</span>
                      Khoa <span className="required">*</span>
                    </label>
                    <select
                      className="modern-input"
                      value={classForm.khoa}
                      onChange={(e) => setClassForm({ ...classForm, khoa: e.target.value })}
                    >
                      <option value="">Chọn khoa</option>
                      <option value="Khoa Công nghệ Thông tin">Khoa Công nghệ Thông tin</option>
                      <option value="Khoa Điện tử - Viễn thông">Khoa Điện tử - Viễn thông</option>
                      <option value="Khoa Báo chí - Truyền thông">Khoa Báo chí - Truyền thông</option>
                      <option value="Khoa Kinh tế - Quản lý">Khoa Kinh tế - Quản lý</option>
                    </select>
                  </div>

                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">🎯</span>
                      Bậc hệ đào tạo <span className="required">*</span>
                    </label>
                    <select
                      className="modern-input"
                      value={classForm.bacHeDaoTao}
                      onChange={(e) => setClassForm({ ...classForm, bacHeDaoTao: e.target.value })}
                    >
                      <option value="">Chọn bậc</option>
                      <option value="Đại học">Đại học</option>
                      <option value="Cao đẳng">Cao đẳng</option>
                      <option value="Sau đại học">Sau đại học</option>
                    </select>
                  </div>

                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">📅</span>
                      Niên khóa <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className="modern-input"
                      placeholder="VD: 2025-2029"
                      value={classForm.nienKhoa}
                      onChange={(e) => setClassForm({ ...classForm, nienKhoa: e.target.value })}
                    />
                  </div>

                  <div className="modern-form-group">
                    <label className="modern-label">
                      <span className="label-icon">👥</span>
                      Số lượng sinh viên <span className="required">*</span>
                    </label>
                    <input
                      type="number"
                      className="modern-input"
                      placeholder="VD: 45"
                      value={classForm.soLuongSinhVien}
                      onChange={(e) => setClassForm({ ...classForm, soLuongSinhVien: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <div className="modern-modal-footer">
                <button className="modern-btn modern-btn-secondary" onClick={() => setShowAddClass(false)}>
                  Hủy
                </button>
                <button className="modern-btn modern-btn-primary" onClick={handleSaveClass}>
                  Tạo lớp
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Chi tiết lớp học */}
        {showClassDetail && (
          <div className="class-detail-section">
            <div className="section-header">
              <h3>Chi tiết lớp học - {showClassDetail.maLop}</h3>
              <button className="btn btn-secondary" onClick={() => setShowClassDetail(null)}>✕ Đóng</button>
            </div>
            <div className="coming-soon">
              <div className="coming-soon-content">
                <div className="coming-soon-icon">🚧</div>
                <h2>Đang phát triển</h2>
                <p>Chức năng chi tiết lớp học sẽ sớm được cập nhật trong phiên bản tiếp theo.</p>
              </div>
            </div>
          </div>
        )}

        {/* Danh sách sinh viên trong lớp */}
        {showStudentList && (
          <div className="student-list-section">
            <div className="section-header">
              <h3>Danh sách sinh viên - {showStudentList}</h3>
              <button className="btn btn-secondary" onClick={() => setShowStudentList(null)}>✕ Đóng</button>
            </div>

            <table className="admin-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Mã sinh viên</th>
                  <th>Tên sinh viên</th>
                  <th>Tên đăng nhập</th>
                  <th>Email</th>
                  <th>Mật khẩu</th>
                  <th>Tiến trình học</th>
                </tr>
              </thead>
              <tbody>
                {danhSachSinhVien[showStudentList]?.map((sv, index) => (
                  <tr key={index}>
                    <td>{sv.stt}</td>
                    <td>{sv.maSinhVien}</td>
                    <td>
                      <div className="user-info">
                        <div className="user-avatar">{sv.tenSinhVien.charAt(0)}</div>
                        <div className="user-details">
                          <div className="user-name">{sv.tenSinhVien}</div>
                        </div>
                      </div>
                    </td>
                    <td>{sv.tenDangNhap}</td>
                    <td>{sv.email}</td>
                    <td>{sv.matKhau}</td>
                    <td>
                      <span className={`status-badge ${sv.tienTrinhHoc === 'Đã học xong' ? 'status-active' :
                        sv.tienTrinhHoc === 'Đang học' ? 'status-active' :
                          'status-inactive'
                        }`}>
                        {sv.tienTrinhHoc}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  const renderRegulationsforStudentsManagement = () => {
    // Dữ liệu các quy định
    const regulations = [
      {
        id: 'training',
        title: 'Quy chế đào tạo',
        content: {
          title: 'Quy chế đào tạo đại học hệ chính quy',
          sections: [
            {
              subtitle: 'Chương I: Những quy định chung',
              items: [
                'Điều 1: Phạm vi điều chỉnh và đối tượng áp dụng',
                'Điều 2: Mục tiêu đào tạo',
                'Điều 3: Thời gian đào tạo',
                'Điều 4: Khối lượng kiến thức tối thiểu'
              ]
            },
            {
              subtitle: 'Chương II: Tổ chức đào tạo',
              items: [
                'Điều 5: Chương trình đào tạo',
                'Điều 6: Kế hoạch đào tạo',
                'Điều 7: Đăng ký học tập',
                'Điều 8: Thời khóa biểu'
              ]
            },
            {
              subtitle: 'Chương III: Kiểm tra và đánh giá',
              items: [
                'Điều 9: Hình thức kiểm tra',
                'Điều 10: Thang điểm và cách tính điểm',
                'Điều 11: Điều kiện dự thi',
                'Điều 12: Quy định về thi lại'
              ]
            }
          ]
        }
      },
      {
        id: 'training-points',
        title: 'Quy định rèn luyện / điểm rèn luyện',
        content: {
          title: 'Quy định về điểm rèn luyện sinh viên',
          sections: [
            {
              subtitle: 'Mục I: Mục đích và ý nghĩa',
              items: [
                'Điểm rèn luyện là thước đo mức độ chấp hành nội quy, quy chế của nhà trường',
                'Điểm rèn luyện được tính theo thang điểm 100',
                'Điểm rèn luyện tối thiểu để được xét tốt nghiệp là 50 điểm'
              ]
            },
            {
              subtitle: 'Mục II: Cách tính điểm rèn luyện',
              items: [
                'Điểm chuyên cần: 25 điểm',
                'Điểm ý thức học tập: 25 điểm',
                'Điểm ý thức và kết quả tham gia các hoạt động: 25 điểm',
                'Điểm ý thức chấp hành nội quy, quy chế: 25 điểm'
              ]
            },
            {
              subtitle: 'Mục III: Xử lý vi phạm',
              items: [
                'Vi phạm nội quy: trừ 5-10 điểm',
                'Vi phạm quy chế thi: trừ 10-20 điểm',
                'Vi phạm nghiêm trọng: trừ 20-50 điểm'
              ]
            }
          ]
        }
      },
      {
        id: 'tuition',
        title: 'Quy định về học phí / tài chính',
        content: {
          title: 'Quy định về học phí và các khoản thu',
          sections: [
            {
              subtitle: 'Điều 1: Học phí',
              items: [
                'Học phí được tính theo tín chỉ',
                'Mức học phí: 300.000 VNĐ/tín chỉ',
                'Học phí được thu theo học kỳ',
                'Sinh viên có thể đóng học phí theo từng môn học'
              ]
            },
            {
              subtitle: 'Điều 2: Các khoản thu khác',
              items: [
                'Phí dịch vụ sinh viên: 200.000 VNĐ/học kỳ',
                'Phí bảo hiểm y tế: 150.000 VNĐ/học kỳ',
                'Phí thẻ sinh viên: 50.000 VNĐ/thẻ',
                'Phí in ấn, photo: theo quy định của thư viện'
              ]
            },
            {
              subtitle: 'Điều 3: Chính sách miễn giảm',
              items: [
                'Sinh viên thuộc hộ nghèo: giảm 50% học phí',
                'Sinh viên có thành tích xuất sắc: giảm 30% học phí',
                'Sinh viên khuyết tật: miễn 100% học phí',
                'Sinh viên con thương binh, liệt sĩ: giảm 70% học phí'
              ]
            }
          ]
        }
      },
      {
        id: 'reserve',
        title: 'Quy định bảo lưu / thôi học / nghỉ học',
        content: {
          title: 'Quy định về bảo lưu kết quả học tập',
          sections: [
            {
              subtitle: 'Điều 1: Bảo lưu kết quả học tập',
              items: [
                'Sinh viên có thể bảo lưu kết quả học tập tối đa 2 năm',
                'Điều kiện bảo lưu: đã hoàn thành ít nhất 30 tín chỉ',
                'Thời gian bảo lưu được tính vào thời gian đào tạo tối đa',
                'Sinh viên phải nộp đơn xin bảo lưu trước khi nghỉ học'
              ]
            },
            {
              subtitle: 'Điều 2: Thôi học',
              items: [
                'Sinh viên có thể xin thôi học bất cứ lúc nào',
                'Phải nộp đơn xin thôi học và được Hiệu trưởng phê duyệt',
                'Sinh viên thôi học sẽ được hoàn trả học phí theo quy định',
                'Kết quả học tập đã đạt được sẽ được bảo lưu trong 2 năm'
              ]
            },
            {
              subtitle: 'Điều 3: Nghỉ học tạm thời',
              items: [
                'Sinh viên có thể xin nghỉ học tạm thời do lý do sức khỏe',
                'Thời gian nghỉ tối đa: 1 học kỳ',
                'Phải có giấy tờ y tế xác nhận',
                'Sinh viên phải đăng ký học lại các môn học đã nghỉ'
              ]
            }
          ]
        }
      },
      {
        id: 'internship',
        title: 'Quy định thực tập / tốt nghiệp',
        content: {
          title: 'Quy định về thực tập và tốt nghiệp',
          sections: [
            {
              subtitle: 'Điều 1: Thực tập',
              items: [
                'Thực tập là môn học bắt buộc trong chương trình đào tạo',
                'Thời gian thực tập: 8 tuần (4 tín chỉ)',
                'Địa điểm thực tập: do nhà trường sắp xếp hoặc sinh viên tự tìm',
                'Sinh viên phải có báo cáo thực tập và được đánh giá'
              ]
            },
            {
              subtitle: 'Điều 2: Đồ án tốt nghiệp',
              items: [
                'Đồ án tốt nghiệp: 10 tín chỉ',
                'Sinh viên phải đăng ký đề tài và được duyệt',
                'Thời gian thực hiện: 1 học kỳ',
                'Phải có báo cáo và bảo vệ trước hội đồng'
              ]
            },
            {
              subtitle: 'Điều 3: Điều kiện tốt nghiệp',
              items: [
                'Hoàn thành đủ số tín chỉ theo chương trình đào tạo',
                'Điểm trung bình tích lũy đạt từ 2.0 trở lên',
                'Điểm rèn luyện đạt từ 50 điểm trở lên',
                'Hoàn thành thực tập và đồ án tốt nghiệp'
              ]
            }
          ]
        }
      },
      {
        id: 'discipline',
        title: 'Xử lý kỷ luật sinh viên',
        content: {
          title: 'Quy định xử lý kỷ luật sinh viên',
          sections: [
            {
              subtitle: 'Điều 1: Các hình thức kỷ luật',
              items: [
                'Khiển trách: vi phạm nhẹ lần đầu',
                'Cảnh cáo: vi phạm nhẹ lần thứ hai',
                'Đình chỉ học tập: vi phạm nghiêm trọng',
                'Buộc thôi học: vi phạm rất nghiêm trọng'
              ]
            },
            {
              subtitle: 'Điều 2: Vi phạm trong thi cử',
              items: [
                'Sử dụng tài liệu không được phép: cảnh cáo',
                'Trao đổi bài trong phòng thi: đình chỉ học tập 1 học kỳ',
                'Sử dụng thiết bị điện tử: đình chỉ học tập 1 năm',
                'Nhờ người thi hộ: buộc thôi học'
              ]
            },
            {
              subtitle: 'Điều 3: Vi phạm khác',
              items: [
                'Gây rối trật tự: khiển trách đến cảnh cáo',
                'Đánh nhau: cảnh cáo đến đình chỉ học tập',
                'Sử dụng ma túy: buộc thôi học',
                'Vi phạm pháp luật: tùy theo mức độ vi phạm'
              ]
            }
          ]
        }
      },
      {
        id: 'living',
        title: 'Nội quy sinh hoạt học viện',
        content: {
          title: 'Nội quy sinh hoạt trong học viện',
          sections: [
            {
              subtitle: 'Điều 1: Giờ giấc sinh hoạt',
              items: [
                'Giờ mở cửa: 6:00 - 22:00',
                'Giờ học: 7:00 - 21:00',
                'Giờ nghỉ trưa: 12:00 - 13:30',
                'Giờ tắt đèn ký túc xá: 23:00'
              ]
            },
            {
              subtitle: 'Điều 2: Vệ sinh môi trường',
              items: [
                'Giữ gìn vệ sinh chung trong khuôn viên',
                'Không vứt rác bừa bãi',
                'Tham gia các hoạt động vệ sinh định kỳ',
                'Bảo vệ cây xanh và tài sản chung'
              ]
            },
            {
              subtitle: 'Điều 3: An toàn và trật tự',
              items: [
                'Tuân thủ quy định về an toàn lao động',
                'Không sử dụng các thiết bị điện không an toàn',
                'Báo cáo kịp thời các sự cố xảy ra',
                'Tham gia các buổi tập huấn an toàn'
              ]
            }
          ]
        }
      },
      {
        id: 'forms',
        title: 'Biểu mẫu liên quan đến sinh viên',
        content: {
          title: 'Danh sách biểu mẫu dành cho sinh viên',
          sections: [
            {
              subtitle: 'Biểu mẫu đăng ký học tập',
              items: [
                'Đơn đăng ký học lại',
                'Đơn đăng ký học vượt',
                'Đơn xin bảo lưu kết quả học tập',
                'Đơn xin thôi học',
                'Đơn xin nghỉ học tạm thời'
              ]
            },
            {
              subtitle: 'Biểu mẫu thực tập và tốt nghiệp',
              items: [
                'Đơn đăng ký đề tài tốt nghiệp',
                'Báo cáo thực tập',
                'Báo cáo đồ án tốt nghiệp',
                'Đơn xin bảo vệ tốt nghiệp',
                'Biên bản bảo vệ tốt nghiệp'
              ]
            },
            {
              subtitle: 'Biểu mẫu khác',
              items: [
                'Đơn xin cấp lại thẻ sinh viên',
                'Đơn xin xác nhận sinh viên',
                'Đơn xin miễn giảm học phí',
                'Đơn khiếu nại, tố cáo',
                'Đơn xin cấp bảng điểm'
              ]
            }
          ]
        }
      }
    ];

    const handleRegulationClick = (regulation) => {
      setSelectedRegulation(regulation);
    };

    return (
      <div className="admin-section">
        <div className="section-header">
          <h2>📋 Quy Định Sinh Viên</h2>
          <p>Quản lý các quy định và quy chế dành cho sinh viên</p>
        </div>

        <div className="regulations-container">
          <div className="regulations-sidebar">
            <div className="regulations-header">
              <span className="folder-icon">📁</span>
              <h3>Danh sách Quy Định</h3>
            </div>
            <div className="regulations-content">
              <div className="regulations-list">
                {regulations.map((regulation) => (
                  <div
                    key={regulation.id}
                    className={`regulation-item ${selectedRegulation?.id === regulation.id ? 'active' : ''}`}
                    onClick={() => handleRegulationClick(regulation)}
                  >
                    <span className="regulation-text">{regulation.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="regulations-main-content">
            {selectedRegulation ? (
              <div className="regulation-detail">
                <div className="detail-header">
                  <h2>{selectedRegulation.content.title}</h2>
                </div>
                <div className="detail-content">
                  {selectedRegulation.content.sections.map((section, index) => (
                    <div key={index} className="detail-section">
                      <h3 className="section-title">{section.subtitle}</h3>
                      <ul className="section-list">
                        {section.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="section-item">{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="content-placeholder">
                <div className="placeholder-icon">📄</div>
                <h3>Chọn quy định để xem chi tiết</h3>
                <p>Vui lòng chọn một quy định từ danh sách bên trái để xem nội dung chi tiết</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderChangePassword = () => {
    return (
      <div className="change-password-section">
        <div className="section-header">
          <h2>Đổi Mật Khẩu</h2>
          <p>Thay đổi mật khẩu cho tài khoản: <strong>{user?.fullName}</strong> ({user?.username})</p>
        </div>

        <div className="change-password-content">
          {passwordSuccess ? (
            <div className="success-container">
              <div className="success-icon">✅</div>
              <h3>Đổi mật khẩu thành công!</h3>
              <p>Mật khẩu của bạn đã được cập nhật thành công.</p>
              <p>Đang chuyển về trang chủ...</p>
            </div>
          ) : (
            <div className="password-form-container">
              <form onSubmit={handleChangePassword} className="password-form">
                {passwordError && (
                  <div className="error-message">
                    <span className="error-icon">⚠️</span>
                    <span>{passwordError}</span>
                    <div style={{ fontSize: '12px', marginTop: '5px', color: '#666' }}>
                      Nếu vấn đề vẫn tiếp tục, vui lòng kiểm tra kết nối mạng hoặc liên hệ quản trị viên.
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="currentPassword">
                    Mật khẩu hiện tại <span className="required">*</span>
                  </label>
                  <input
                    type="password"
                    id="currentPassword"
                    name="currentPassword"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                    placeholder="Nhập mật khẩu hiện tại"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="newPassword">
                    Mật khẩu mới <span className="required">*</span>
                  </label>
                  <input
                    type="password"
                    id="newPassword"
                    name="newPassword"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="confirmPassword">
                    Xác nhận mật khẩu mới <span className="required">*</span>
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    placeholder="Nhập lại mật khẩu mới"
                    required
                  />
                </div>

                <div className="password-requirements">
                  <h4>Yêu cầu mật khẩu:</h4>
                  <ul>
                    <li className={passwordForm.newPassword.length >= 6 ? 'requirement-valid' : 'requirement-invalid'}>
                      <span className="req-icon">{passwordForm.newPassword.length >= 6 ? '✓' : '✗'}</span>
                      Tối thiểu 6 ký tự
                    </li>
                    <li className={passwordForm.newPassword !== passwordForm.currentPassword ? 'requirement-valid' : 'requirement-invalid'}>
                      <span className="req-icon">{passwordForm.newPassword !== passwordForm.currentPassword ? '✓' : '✗'}</span>
                      Khác mật khẩu hiện tại
                    </li>
                    <li className={passwordForm.newPassword === passwordForm.confirmPassword && passwordForm.confirmPassword ? 'requirement-valid' : 'requirement-invalid'}>
                      <span className="req-icon">{passwordForm.newPassword === passwordForm.confirmPassword && passwordForm.confirmPassword ? '✓' : '✗'}</span>
                      Mật khẩu xác nhận khớp
                    </li>
                  </ul>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setActiveTab('dashboard')}
                    disabled={passwordLoading}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={passwordLoading}
                  >
                    {passwordLoading ? 'Đang đổi...' : 'Đổi mật khẩu'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'users':
        return renderUserManagement();
      case 'permissions':
        return renderPermissionManagement();
      case 'students':
        return renderStudentManagement();
      case 'regulations':
        return renderRegulationsforStudentsManagement();
      case 'rooms':
        return renderRoomManagement();
      case 'classes':
        return renderClassManagement();
      case 'news':
        return <NewsManagement />;
      case 'settings':
        return renderSystemSettings();
      case 'change-password':
        return renderChangePassword();
      default:
        return renderDepartmentsManagement();
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>⏳ Đang tải dữ liệu dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-container">
      {/* Hiển thị sidebar nếu visible */}
      {sidebarVisible && (
        <div className={`admin-sidebar ${!sidebarVisible ? "hidden" : ""}`}>
          <div className="sidebar-header">
            <div className="sidebar-title-row">
              <h3>PTIT Admin</h3>
              <div className="admin-close" onClick={() => setSidebarVisible(false)}>✕</div>
            </div>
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
                Trang chủ
              </button>
              <button
                className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveTab('dashboard')}
              >
                Tổng quan hệ thống
              </button>
            </div>

            <div className="nav-section">
              <h4>QUẢN LÝ NGƯỜI DÙNG</h4>
              <button
                className={`nav-item ${activeTab === 'users' ? 'active' : ''}`}
                onClick={() => setActiveTab('users')}
              >
                Tài khoản người dùng
              </button>
              <button
                className={`nav-item ${activeTab === 'permissions' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('permissions');
                  setRoleFilter('Tất cả');
                  setStatusFilter('Tất cả');
                  setSearchTerm('');
                  setCurrentPage(1);
                }}
              >
                Phân quyền truy cập
              </button>
            </div>

            <div className="nav-section">
              <h4>TỔ CHỨC</h4>
              <button
                className={`nav-item ${activeTab === 'departments' ? 'active' : ''}`}
                onClick={() => setActiveTab('departments')}
              >
                Khoa
              </button>
              <button
                className={`nav-item ${activeTab === 'rooms' ? 'active' : ''}`}
                onClick={() => setActiveTab('rooms')}
              >
                Phòng
              </button>
              <button
                className={`nav-item ${activeTab === 'classes' ? 'active' : ''}`}
                onClick={() => setActiveTab('classes')}
              >
                Lớp
              </button>
            </div>

            <div className="nav-section">
              <h4>NỘI DUNG - THÔNG TIN</h4>
              <button
                className={`nav-item ${activeTab === 'news' ? 'active' : ''}`}
                onClick={() => setActiveTab('news')}
              >
                Tin tức - Thông báo
              </button>
              <button
                className={`nav-item ${activeTab === 'regulations' ? 'active' : ''}`}
                onClick={() => setActiveTab('regulations')}
              >
                Quy định sinh viên
              </button>
            </div>

            <div className="nav-section">
              <h4>HỆ THỐNG</h4>
              <button
                className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                Cấu hình hệ thống
              </button>
              <button
                className={`nav-item ${activeTab === 'change-password' ? 'active' : ''}`}
                onClick={() => setActiveTab('change-password')}
                title="Đổi mật khẩu"
              >
                Đổi mật khẩu
              </button>
              <button
                className="nav-item logout-link"
                onClick={() => {
                  if (window.confirm('Bạn có chắc chắn muốn đăng xuất?')) {
                    logout();
                    navigate('/');
                  }
                }}
              >
                Đăng xuất
              </button>
            </div>
          </nav>
        </div>
      )}


      <div className="admin-content">
        {/* Hamburger */}
        <button
          className="admin-hamburger"
          onClick={() => setSidebarVisible(!sidebarVisible)}
        >
          ☰
        </button>
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminDashboard;
