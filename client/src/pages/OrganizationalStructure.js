import { Link } from 'react-router-dom';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import TopBar from '../components/TopBar';
import './OrganizationalStructure.css';


const OrganizationalStructure = () => {

  return (
    <div className="organizational-structure">
      <TopBar />
      <PtitHeader />

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <Link to="/">Trang chủ</Link> &gt; <span>Cơ cấu tổ chức</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Page Title */}
          <div className="page-header">
            <h1 className="page-title">Cơ cấu tổ chức</h1>
            <p className="page-subtitle">Sơ đồ tổ chức Học viện Công nghệ Bưu chính Viễn thông</p>
          </div>

          {/* Organizational Chart */}
          <div className="org-chart-section">
            <div className="chart-container">
              <img src="/images/sodotochuc.png" alt="Sơ đồ tổ chức PTIT" className="org-chart-image" />
            </div>
          </div>

          {/* Additional Information */}
          <div className="content-section">
            <div className="org-info">
              <h2>Thông tin về cơ cấu tổ chức</h2>
              <p>
                Học viện Công nghệ Bưu chính Viễn thông được tổ chức theo mô hình đại học hiện đại với cơ cấu 
                tổ chức khoa học, hợp lý, đảm bảo hiệu quả trong hoạt động đào tạo, nghiên cứu khoa học và 
                chuyển giao công nghệ.
              </p>
              
              <div className="org-structure">
                <h3>Cấu trúc tổ chức chính:</h3>
                <ul>
                  <li><strong>Ban Giám hiệu:</strong> Lãnh đạo cao nhất của Học viện</li>
                  <li><strong>Các Khoa/Viện:</strong> Đơn vị đào tạo chuyên môn</li>
                  <li><strong>Phòng ban chức năng:</strong> Hỗ trợ hoạt động quản lý</li>
                  <li><strong>Trung tâm nghiên cứu:</strong> Thực hiện nghiên cứu khoa học</li>
                  <li><strong>Đơn vị phục vụ:</strong> Hỗ trợ sinh viên và giảng viên</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <PtitFooter />
    </div>
  );
};

export default OrganizationalStructure;
