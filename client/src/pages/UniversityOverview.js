import { Link } from 'react-router-dom';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import TopBar from '../components/TopBar';
import './UniversityOverview.css';

const UniversityOverview = () => {
  

  return (
    <div className="university-overview">
      {/* Top Bar (Red) */}
      <TopBar />
      <PtitHeader />

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <Link to="/">Trang chủ</Link> &gt; <span>Tổng quan Học viện</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Hero Image */}
          <div className="hero-image-section">
            <img src="/images/ptitbuilding.png" alt="PTIT Building" className="hero-building-image" />
          </div>

          {/* Content Section */}
          <div className="content-section">
            <h1 className="page-title">Học viện Công nghệ Bưu chính Viễn thông tự hào là Cơ sở Giáo dục Đại học trong điểm Quốc gia về Kỹ thuật, Công nghệ</h1>
            
            <div className="content-body">
              <p>
                Học viện Công nghệ Bưu chính Viễn thông, tiền thân là Trường Bưu điện – Vô tuyến điện (1953) được thành lập theo quyết 
                định số 516/TTg của Thủ tướng Chính phủ ngày 11 tháng 7 năm 1997 trên cơ sở sáp xếp lại 4 đơn vị nghiên cứu, đào tạo thành 
                viên thuộc Tổng Công ty Bưu chính Viễn thông Việt Nam (nay là Tập đoàn Bưu chính Viễn thông Việt Nam VNPT). Từ ngày 
                1/7/2014, theo Quyết định số 878/QĐ-BTTTT của Bộ trưởng Bộ Thông tin và Truyền thông, Học viện Công nghệ Bưu chính 
                Viễn thông được điều chuyển từ Tập đoàn Bưu chính Viễn thông Việt Nam về trực thuộc Bộ Thông tin và Truyền thông (nay 
                là Bộ Khoa học và Công nghệ).
              </p>

              <p>
                <strong>Ngày 27/02/2025, Chính Phủ đã ban hành Quyết định số: 452/QĐ-TTg về việc Phê duyệt quy hoạch mạng lưới cơ sở giáo 
                dục đại học và sơ phạm thời kỳ 2021-2030, tầm nhìn đến năm 2050. Theo đó, Học viện Công nghệ Bưu chính Viễn thông 
                là 1 trong 5 cơ sở giáo dục đại học được định hướng phát triển thành cơ sở giáo dục đại học trọng điểm Quốc gia về kỹ 
                thuật, công nghệ có chất lượng và uy tín ngang tầm khu vực.</strong>
              </p>

              <p>
                Với vị thế là Cơ sở Giáo dục Đại học trọng điểm Quốc gia về Kỹ thuật, Công nghệ và uy tín trong các hoạt động Nghiên cứu 
                Khoa học, Giáo dục Đào tạo, Khởi nghiệp và Đổi mới sáng tạo, Học viện Công nghệ Bưu chính Viễn thông đóng vai trò hạt 
                nhân, nòng cốt trong đào tạo nguồn nhân lực chất lượng cao và nhân tài; nghiên cứu, phát triển và đổi mới sáng tạo phục vụ 
                các lĩnh vực công nghệ cao, công nghệ chiến lược và chuyển đổi số quốc gia.
              </p>

              <p>
                Học viện là các trường công lập có nằng lực, uy tín hàng đầu về đào tạo, nghiên cứu một số ngành, lĩnh vực công nghệ theo 
                chất, môi nhóm trong thời đại kỹ nguyên số với nhiều chương trình đào tạo công nghệ số như Công nghệ thông tin, Điện tử, 
                Viễn thông, Trí tuệ nhân tạo, Vì mạch bán dẫn, An toàn thông tin, Khoa học Máy tính, Kỹ thuật dữ liệu... Học viện Công nghệ 
                Bưu chính Viễn thông là trường Đại học tiên phong trong mở các ngành đào tạo liên ngành lần đầu tiên tại Việt Nam như: 
                Công nghệ Đa phương tiện, Công nghệ tài chính, Thiết kế và Phát triển Game, Công nghệ Internet Đồ vật, Truyền thông Đa 
                phương tiện...
              </p>

              <p>
                Học viện Công nghệ Bưu chính Viễn thông là 1 trong 7 trường Đại học đào tạo nguồn nhân lực An toàn thông tin trong điểm 
                Quốc gia từ năm 2013; 1 trong 5 trường đại học thuộc liên minh các cơ sở giáo dục đào tạo ngành Vì mạch bán dẫn từ năm 
                2023. Là đơn vị giáo dục duy nhất của Việt Nam nhận giải thưởng Công nghệ thông tin uy tín ASOCIO 2024 hạng mục Giáo 
                dục số, được tổ chức SCImago bình chọn giữ vị trí số 1 về tiềm năng đổi mới sáng tạo trong bảng xếp hạng các cơ sở nghiên 
                cứu khoa học tại Việt Nam. Trong lĩnh vực khoa học máy tính, Học viện cũng là Cơ sở giáo dục Đại học duy nhất tại Việt Nam 
                được xếp hạng trong bảng xếp hạng CS ranking Châu Á.
              </p>
            </div>

            {/* Development History Section */}
            <div className="history-section">
              <h2 className="section-title">Lịch sử phát triển Học viện Công nghệ Bưu chính Viễn thông</h2>
              
              <div className="timeline">
                <div className="timeline-item">
                  <div className="timeline-date">07/09/1953</div>
                  <div className="timeline-content">Thành lập trường Đại học Bưu điện – Vô tuyến điện</div>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-date">17/09/1966</div>
                  <div className="timeline-content">Thành lập Viện Khoa học Kỹ thuật Bưu điện RIPT</div>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-date">08/04/1975</div>
                  <div className="timeline-content">Thành lập Viện Kinh tế Bưu điện ERIPT</div>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-date">28/05/1988</div>
                  <div className="timeline-content">Thành lập Trung tâm Đào tạo Bưu chính Viễn thông II (PTTC2)</div>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-date">11/07/1997</div>
                  <div className="timeline-content">
                    <strong>Thành lập Học viện Công nghệ Bưu chính Viễn thông trên cơ sở sáp xếp lại 4 đơn vị thành viên của Tổng công ty Bưu chính Viễn thông Việt Nam (nay là Tập đoàn BCVT Việt Nam) bao gồm:</strong>
                    <ul>
                      <li>Trung tâm Đào tạo Bưu chính Viễn thông 1</li>
                      <li>Trung tâm Đào tạo Bưu chính Viễn thông 2</li>
                      <li>Viện Khoa học kỹ thuật Bưu điện</li>
                      <li>Viện Kinh tế Bưu điện</li>
                    </ul>
                  </div>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-date">17/09/1997</div>
                  <div className="timeline-content">Công bố Quyết định thành lập Học viện Công nghệ BCVT</div>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-date">22/3/1999</div>
                  <div className="timeline-content">Thành lập Trung tâm Công nghệ thông tin CDIT trực thuộc Học viện</div>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-date">01/07/2014</div>
                  <div className="timeline-content">Học viện được điều chuyển từ Tập đoàn Bưu chính Viễn thông về Bộ Thông tin và Truyền thông (nay là Bộ Khoa học và Công nghệ)</div>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-date">27/02/2025</div>
                  <div className="timeline-content">Học viện được lựa chọn quy hoạch trở thành Cơ sở Giáo dục Đại học trọng điểm Quốc gia về kỹ thuật, công nghệ theo Quyết định số: 452/QĐ-TTg của Thủ tướng Chính phủ</div>
                </div>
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

export default UniversityOverview;
