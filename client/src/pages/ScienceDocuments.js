import TopBar from '../components/TopBar';
import PtitHeader from '../components/PtitHeader';
import PtitFooter from '../components/PtitFooter';
import HeroBanner from '../components/HeroBanner';
import './ScienceDocuments.css';
const documents = [
  {
    id: 1,
    soVanBan: '503/QĐ-HV',
    ngayBanHanh: '30/06/2014',
    hieuLuc: '30/06/2014',
    trichYeu: 'Quy định quản lý thực hiện Báo cáo chuyên đề khoa học cấp Học viện',
    loaiVanBan: 'Quy định',
    coQuan: 'HV',
    dinhKem: '503/QĐ-HV',
  },
  {
    id: 2,
    soVanBan: '179/QĐ-HV',
    ngayBanHanh: '21/04/2015',
    hieuLuc: '01/01/2015',
    trichYeu: 'Quy định nhiệm vụ trong hoạt động đào tạo và nghiên cứu khoa học của cán bộ tại các đơn vị thuộc Học viện',
    loaiVanBan: 'Quy định',
    coQuan: 'HV',
    dinhKem: '179/QĐ-HV',
  },
  {
    id: 3,
    soVanBan: '1023/QĐ-HV',
    ngayBanHanh: '22/11/2018',
    hieuLuc: '22/11/2018',
    trichYeu: 'Quy định về tiêu chuẩn và ứng xử đạo đức trong hoạt động KH&CN của Học viện',
    loaiVanBan: 'Quyết định',
    coQuan: 'HV',
    dinhKem: '1023/QĐ-HV',
  },
  {
    id: 4,
    soVanBan: '521/QĐ-HV',
    ngayBanHanh: '17/07/2020',
    hieuLuc: '17/07/2020',
    trichYeu: 'Quy định về hoạt động nghiên cứu khoa học của sinh viên Học viện Công nghệ BCVT',
    loaiVanBan: 'Quyết định',
    coQuan: 'HV',
    dinhKem: '521/QĐ-HV',
  },
  {
    id: 5,
    soVanBan: '967/QĐ-HV',
    ngayBanHanh: '28/10/2021',
    hieuLuc: '28/10/2021',
    trichYeu: 'Triết lý giáo dục của Học viện Công nghệ BCVT',
    loaiVanBan: 'Quyết định',
    coQuan: 'HV',
    dinhKem: '967/QĐ-HV',
  },
  {
    id: 6,
    soVanBan: '191/QĐ-HV',
    ngayBanHanh: '16/02/2023',
    hieuLuc: '16/02/2023',
    trichYeu: 'Quy định về văn hóa học đường và chuẩn mực ứng xử của người học tại Học viện Công nghệ BCVT',
    loaiVanBan: 'Quyết định',
    coQuan: 'HV',
    dinhKem: '191/QĐ-HV',
  },
  {
    id: 7,
    soVanBan: '100/NQ-HĐHV',
    ngayBanHanh: '24/04/2023',
    hieuLuc: '24/04/2023',
    trichYeu: 'Chiến lược phát triển khoa học, công nghệ và đổi mới sáng tạo của Học viện Công nghệ BCVT giai đoạn 2023–2025 tầm nhìn 2030',
    loaiVanBan: 'Quyết định',
    coQuan: 'HV',
    dinhKem: '100/NQ-HĐHV',
  },
  {
    id: 8,
    soVanBan: '656/QĐ-HV',
    ngayBanHanh: '16/05/2023',
    hieuLuc: '16/05/2023',
    trichYeu: 'Quy chế tổ chức và hoạt động của phòng thí nghiệm chuyên sâu tại Học viện Công nghệ BCVT',
    loaiVanBan: 'Quyết định',
    coQuan: 'HV',
    dinhKem: '656/QĐ-HV',
  }
];

const ScienceDocuments = () => {
  return (
    <div className="science-documents">
      <TopBar />
      <PtitHeader />
        <HeroBanner
        backgroundImage="/images/thuvienptit.png"
        title="Văn bản Khoa học Công nghệ"
        breadcrumb={<><span className="home-icon">🏠</span> &gt; Khoa học công nghệ</>} 
      />
       <main className="main-content">
        <div className="container">
              <div className="search-container">
                <input
                  type="text"
                  className="search-input"
                  placeholder="Nhập thông tin tìm kiếm"
                />
                <button className="search-button">Tìm kiếm</button>
              </div>

          <div className="table-responsive">
            <table className="science-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Số văn bản</th>
                  <th>Ngày ban hành</th>
                  <th>Thời gian bắt đầu hiệu lực</th>
                  <th>Trích yếu nội dung</th>
                  <th>Loại văn bản</th>
                  <th>Cơ quan ban hành</th>
                  <th>Đính kèm</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc, index) => (
                  <tr key={doc.id}>
                    <td>{index + 1}</td>
                    <td>{doc.soVanBan}</td>
                    <td>{doc.ngayBanHanh}</td>
                    <td>{doc.hieuLuc}</td>
                    <td>{doc.trichYeu}</td>
                    <td>{doc.loaiVanBan}</td>
                    <td>{doc.coQuan}</td>
                    <td>
                      <a href={`#`} target="_blank" rel="noopener noreferrer">
                        {doc.dinhKem}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <PtitFooter />
    </div>
  );
};

export default ScienceDocuments;
