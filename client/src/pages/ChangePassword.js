import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { userService } from '../services/userService';
import './ChangePassword.css';

const ChangePassword = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    try {
      setLoading(true);
      setError('');

      // Validation
      if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
        setError('Vui lòng điền đầy đủ thông tin');
        setLoading(false);
        return;
      }

      if (formData.newPassword.length < 6) {
        setError('Mật khẩu mới phải có ít nhất 6 ký tự');
        setLoading(false);
        return;
      }

      if (formData.newPassword !== formData.confirmPassword) {
        setError('Mật khẩu xác nhận không khớp');
        setLoading(false);
        return;
      }

      if (formData.newPassword === formData.currentPassword) {
        setError('Mật khẩu mới phải khác mật khẩu hiện tại');
        setLoading(false);
        return;
      }

      // Gọi API đổi mật khẩu
      await userService.changePassword({
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword
      });

      setSuccess(true);
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });

      // Redirect sau 3 giây
      setTimeout(() => {
        navigate('/admin');
      }, 3000);

    } catch (error) {
      setError(error.message || 'Đổi mật khẩu thất bại');
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    navigate('/admin');
  };

  return (
    <div className="change-password-container">
      <div className="change-password-wrapper">
        <div className="change-password-header">
          <button className="back-button" onClick={goBack}>
            ← Quay lại
          </button>
          <h1>Đổi Mật Khẩu</h1>
          <p className="user-info">Tài khoản: {user?.fullName} ({user?.username})</p>
        </div>

        <div className="change-password-form-container">
          {success ? (
            <div className="success-message">
              <div className="success-icon">✓</div>
              <h3>Đổi mật khẩu thành công!</h3>
              <p>Mật khẩu của bạn đã được cập nhật thành công.</p>
              <p>Đang chuyển hướng về trang quản trị...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="change-password-form">
              {error && (
                <div className="error-message">
                  <span className="error-icon">!</span>
                  <span>{error}</span>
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
                  value={formData.currentPassword}
                  onChange={handleInputChange}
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
                  value={formData.newPassword}
                  onChange={handleInputChange}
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
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Nhập lại mật khẩu mới"
                  required
                />
              </div>

              <div className="password-requirements">
                <h4>Yêu cầu mật khẩu:</h4>
                <ul>
                  <li className={formData.newPassword.length >= 6 ? 'valid' : 'invalid'}>
                    <span className="req-icon">{formData.newPassword.length >= 6 ? '✓' : '✗'}</span>
                    Tối thiểu 6 ký tự
                  </li>
                  <li className={formData.newPassword !== formData.currentPassword ? 'valid' : 'invalid'}>
                    <span className="req-icon">{formData.newPassword !== formData.currentPassword ? '✓' : '✗'}</span>
                    Khác mật khẩu hiện tại
                  </li>
                  <li className={formData.newPassword === formData.confirmPassword && formData.confirmPassword ? 'valid' : 'invalid'}>
                    <span className="req-icon">{formData.newPassword === formData.confirmPassword && formData.confirmPassword ? '✓' : '✗'}</span>
                    Mật khẩu xác nhận khớp
                  </li>
                </ul>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={goBack}
                  disabled={loading}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="submit-button"
                  disabled={loading}
                >
                  {loading ? 'Đang đổi...' : 'Đổi mật khẩu'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
